-- =============================================================================
-- Regression test for TR-001: trace_client RLS policies must only grant
-- access to producers the client has an explicit, admin-created relationship
-- with (public.trace_client_relationships) — not every producer in the system.
--
-- This is a raw SQL assertion script, not a pgTAP/Vitest test, because the
-- thing being verified (Postgres RLS policy enforcement) can only be tested
-- against a real Postgres instance evaluating real policies — a mocked
-- Supabase client in a JS test would prove nothing about whether the actual
-- database-level security boundary holds. There was no existing RLS test
-- harness in this repo to extend (confirmed: no pgTAP setup, no existing
-- supabase/tests directory before this file); this is the proposed smallest
-- suitable setup — a self-contained script using plpgsql RAISE EXCEPTION
-- assertions, runnable with nothing beyond the Supabase CLI already used for
-- local development.
--
-- How to run:
--   1. supabase start   (applies every migration, including this fix, to a
--                         fresh local Postgres — never run this against a
--                         real/production database)
--   2. docker exec -i <db-container-name> psql -U postgres -d postgres \
--        -f /path/to/this/file  (copy the file into the container first with
--        `docker cp`, or pipe it directly via `psql ... < this_file.sql`)
--   3. A clean exit with no ERROR output and every "PASS:" line present means
--      the fix holds. Any assertion failure raises an EXCEPTION and the
--      script aborts non-zero.
--   4. supabase stop    (tear down; this never touches real data)
--
-- This script creates and deletes its own fixtures inside explicit
-- transactions and leaves no residual state if it completes successfully.
-- =============================================================================

\set ON_ERROR_STOP on

BEGIN;

INSERT INTO auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, is_sso_user, is_anonymous)
VALUES
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111101', 'authenticated', 'authenticated', 'producer-a@test.local', 'x', now(), now(), now(), '{}', '{}', false, false),
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111102', 'authenticated', 'authenticated', 'producer-b@test.local', 'x', now(), now(), now(), '{}', '{}', false, false),
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111103', 'authenticated', 'authenticated', 'client-x@test.local',  'x', now(), now(), now(), '{}', '{}', false, false),
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111104', 'authenticated', 'authenticated', 'client-y@test.local',  'x', now(), now(), now(), '{}', '{}', false, false),
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111105', 'authenticated', 'authenticated', 'admin@test.local',     'x', now(), now(), now(), '{}', '{}', false, false),
  ('00000000-0000-0000-0000-000000000000', '11111111-1111-1111-1111-111111111106', 'authenticated', 'authenticated', 'agent-a@test.local',   'x', now(), now(), now(), '{}', '{}', false, false);

INSERT INTO public.user_roles (user_id, role) VALUES
  ('11111111-1111-1111-1111-111111111103', 'trace_client'),
  ('11111111-1111-1111-1111-111111111104', 'trace_client'),
  ('11111111-1111-1111-1111-111111111105', 'admin'),
  ('11111111-1111-1111-1111-111111111106', 'field_agent')
ON CONFLICT (user_id, role) DO NOTHING;

INSERT INTO public.trace_products (id, batch_id, product_name, producer_id) VALUES
  ('22222222-2222-2222-2222-222222222201', 'BATCH-A-001', 'Producer A Coffee', '11111111-1111-1111-1111-111111111101'),
  ('22222222-2222-2222-2222-222222222202', 'BATCH-B-001', 'Producer B Coffee', '11111111-1111-1111-1111-111111111102');

INSERT INTO public.trace_events (id, product_id, event_type, recorded_by) VALUES
  ('33333333-3333-3333-3333-333333333301', 'BATCH-A-001', 'harvest', '11111111-1111-1111-1111-111111111106'),
  ('33333333-3333-3333-3333-333333333302', 'BATCH-B-001', 'harvest', '11111111-1111-1111-1111-111111111106');

-- The only legitimate relationship: Client X <-> Producer A.
INSERT INTO public.trace_client_relationships (trace_client_id, producer_id, created_by) VALUES
  ('11111111-1111-1111-1111-111111111103', '11111111-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111105');

COMMIT;

-- ---------------------------------------------------------------------------
-- Assertion helper: fails the script unless the actual count matches expected.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION pg_temp.assert_eq(label text, expected bigint, actual bigint) RETURNS void AS $$
BEGIN
  IF expected IS DISTINCT FROM actual THEN
    RAISE EXCEPTION 'FAIL: % — expected %, got %', label, expected, actual;
  ELSE
    RAISE NOTICE 'PASS: %  (expected % = actual %)', label, expected, actual;
  END IF;
END;
$$ LANGUAGE plpgsql;

-- TEST 1 — Client X (related to Producer A) sees exactly 1 product: BATCH-A-001.
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111103';
SELECT pg_temp.assert_eq('Client X sees exactly 1 related product',
  1, (SELECT count(*) FROM public.trace_products));
SELECT pg_temp.assert_eq('Client X sees exactly 1 related event',
  1, (SELECT count(*) FROM public.trace_events));
ROLLBACK;

-- TEST 2 — Client Y (zero relationships) sees ZERO products and ZERO events.
-- This is the actual TR-001 fix: before this migration, Client Y saw both.
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111104';
SELECT pg_temp.assert_eq('Client Y (no relationship) sees 0 products — TR-001 fix',
  0, (SELECT count(*) FROM public.trace_products));
SELECT pg_temp.assert_eq('Client Y (no relationship) sees 0 events — TR-001 fix',
  0, (SELECT count(*) FROM public.trace_events));
ROLLBACK;

-- TEST 3 — Client X cannot write to trace_products (never had write access; must stay that way).
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111103';
WITH updated AS (
  UPDATE public.trace_products SET product_name = 'hacked' WHERE batch_id = 'BATCH-A-001' RETURNING 1
)
SELECT pg_temp.assert_eq('Client X cannot UPDATE trace_products',
  0, (SELECT count(*) FROM updated));
ROLLBACK;

-- TEST 4 — field_agent access is unaffected by this migration (sees all products, own events only).
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111106';
SELECT pg_temp.assert_eq('field_agent still sees all products (policy untouched by this fix)',
  2, (SELECT count(*) FROM public.trace_products));
SELECT pg_temp.assert_eq('field_agent sees their own recorded events',
  2, (SELECT count(*) FROM public.trace_events WHERE recorded_by = '11111111-1111-1111-1111-111111111106'));
ROLLBACK;

-- TEST 5 — admin access is unaffected (sees everything).
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111105';
SELECT pg_temp.assert_eq('admin still sees all products',
  2, (SELECT count(*) FROM public.trace_products));
SELECT pg_temp.assert_eq('admin still sees all events',
  2, (SELECT count(*) FROM public.trace_events));
ROLLBACK;

-- TEST 6 — a trace_client can see their own relationship row, not anyone else's.
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111103';
SELECT pg_temp.assert_eq('Client X sees exactly their own relationship row',
  1, (SELECT count(*) FROM public.trace_client_relationships));
ROLLBACK;
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111104';
SELECT pg_temp.assert_eq('Client Y sees zero relationship rows (none belong to them)',
  0, (SELECT count(*) FROM public.trace_client_relationships));
ROLLBACK;

-- TEST 7 — a trace_client cannot grant themselves a new relationship.
-- A real RLS WITH CHECK violation raises an error (this is Postgres's actual
-- behaviour for a single-row INSERT, confirmed when this test was written —
-- caught here instead of asserting a row count, since the statement itself
-- never completes).
BEGIN;
SET LOCAL ROLE authenticated;
SET LOCAL request.jwt.claim.sub = '11111111-1111-1111-1111-111111111104';
DO $$
BEGIN
  INSERT INTO public.trace_client_relationships (trace_client_id, producer_id)
  VALUES ('11111111-1111-1111-1111-111111111104', '11111111-1111-1111-1111-111111111102');
  RAISE EXCEPTION 'FAIL: Client Y was able to self-grant a relationship to Producer B';
EXCEPTION
  WHEN insufficient_privilege THEN
    RAISE NOTICE 'PASS: self-service relationship grant correctly denied (insufficient_privilege)';
END $$;
ROLLBACK;

DROP FUNCTION pg_temp.assert_eq(text, bigint, bigint);

-- ---------------------------------------------------------------------------
-- Cleanup
-- ---------------------------------------------------------------------------
BEGIN;
DELETE FROM public.trace_client_relationships WHERE trace_client_id IN ('11111111-1111-1111-1111-111111111103','11111111-1111-1111-1111-111111111104');
DELETE FROM public.trace_events WHERE id IN ('33333333-3333-3333-3333-333333333301','33333333-3333-3333-3333-333333333302');
DELETE FROM public.trace_products WHERE id IN ('22222222-2222-2222-2222-222222222201','22222222-2222-2222-2222-222222222202');
DELETE FROM public.user_roles WHERE user_id IN ('11111111-1111-1111-1111-111111111101','11111111-1111-1111-1111-111111111102','11111111-1111-1111-1111-111111111103','11111111-1111-1111-1111-111111111104','11111111-1111-1111-1111-111111111105','11111111-1111-1111-1111-111111111106');
DELETE FROM auth.users WHERE id IN ('11111111-1111-1111-1111-111111111101','11111111-1111-1111-1111-111111111102','11111111-1111-1111-1111-111111111103','11111111-1111-1111-1111-111111111104','11111111-1111-1111-1111-111111111105','11111111-1111-1111-1111-111111111106');
COMMIT;

\echo 'All TR-001 regression assertions passed.'
