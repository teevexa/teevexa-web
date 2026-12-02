-- =============================================================================
-- TR-001 remediation: trace_client RLS policies granted read access to every
-- producer's data, not just producers the client has a relationship with.
--
-- Root cause: "trace_clients_can_view_products" and "trace_clients_can_view_events"
-- (20260429000001_trace_tables_policies_trigger.sql, lines 81 and 132) check only
-- has_role(auth.uid(), 'trace_client') — no producer/relationship scoping at all.
--
-- This migration:
--   1. Adds trace_client_relationships, the missing link between a trace_client
--      account and the producer(s) it is commercially authorised to see.
--   2. Rewrites both SELECT policies to require an approved relationship row.
--
-- Consequence, stated plainly: no relationship rows exist yet for any existing
-- trace_client account, because this concept did not exist anywhere in the
-- product before this migration (confirmed: no orders/invoices/subscription
-- data anywhere in this schema links a trace_client to a specific producer).
-- After this migration, every trace_client's dashboard will show zero batches
-- until an admin explicitly creates the relationship rows for that client's
-- real, authorised producers. This is intentional and correct: the alternative
-- (grandfathering "every trace_client sees every producer" as a default
-- relationship) would not fix the vulnerability at all, since that blanket
-- access is precisely what TR-001 is. See the remediation report for the
-- recommended next step (an admin-facing way to create these relationships).
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. trace_client_relationships — which trace_client accounts may see which
--    producers. Admin-managed; no self-service creation by design (a client
--    must not be able to grant themselves access to a producer's data).
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.trace_client_relationships (
  id              uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  trace_client_id uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  producer_id     uuid        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at      timestamptz NOT NULL DEFAULT now(),
  created_by      uuid        REFERENCES auth.users(id),
  UNIQUE (trace_client_id, producer_id)
);

ALTER TABLE public.trace_client_relationships ENABLE ROW LEVEL SECURITY;

-- A trace_client can see their own relationship rows (which producers they're
-- connected to) — read-only, so they can tell support "I should see X but don't".
CREATE POLICY "trace_clients_view_own_relationships" ON public.trace_client_relationships
  FOR SELECT TO authenticated
  USING (auth.uid() = trace_client_id);

-- A producer (field_agent-created products are owned by producer_id, which is
-- the auth.uid() that created them) can see who is authorised to view their data.
CREATE POLICY "producers_view_own_relationships" ON public.trace_client_relationships
  FOR SELECT TO authenticated
  USING (auth.uid() = producer_id);

-- Only admins create/modify/revoke relationships. No self-service grant.
CREATE POLICY "admins_manage_relationships" ON public.trace_client_relationships
  FOR ALL TO authenticated
  USING (
    has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  )
  WITH CHECK (
    has_role(auth.uid(), 'admin'::app_role)
    OR has_role(auth.uid(), 'super_admin'::app_role)
  );

CREATE INDEX IF NOT EXISTS idx_trace_client_relationships_client   ON public.trace_client_relationships (trace_client_id);
CREATE INDEX IF NOT EXISTS idx_trace_client_relationships_producer ON public.trace_client_relationships (producer_id);


-- ---------------------------------------------------------------------------
-- 2. Rewrite trace_products SELECT policy for trace_client: role AND an
--    approved relationship to that specific product's producer.
-- ---------------------------------------------------------------------------

DROP POLICY IF EXISTS "trace_clients_can_view_products" ON public.trace_products;

CREATE POLICY "trace_clients_can_view_products" ON public.trace_products
  FOR SELECT TO authenticated
  USING (
    has_role(auth.uid(), 'trace_client'::app_role)
    AND EXISTS (
      SELECT 1 FROM public.trace_client_relationships r
      WHERE r.trace_client_id = auth.uid()
        AND r.producer_id = trace_products.producer_id
    )
  );


-- ---------------------------------------------------------------------------
-- 3. Rewrite trace_events SELECT policy for trace_client the same way.
--    trace_events has no producer_id column directly — it links to
--    trace_products via product_id (text) = trace_products.batch_id (text).
--    This is the same join pattern already used by get_public_trace() in
--    20260921000000_security_hardening_and_funnel.sql, so it's consistent
--    with how this relationship is already expressed elsewhere in this schema.
-- ---------------------------------------------------------------------------

DROP POLICY IF EXISTS "trace_clients_can_view_events" ON public.trace_events;

CREATE POLICY "trace_clients_can_view_events" ON public.trace_events
  FOR SELECT TO authenticated
  USING (
    has_role(auth.uid(), 'trace_client'::app_role)
    AND EXISTS (
      SELECT 1
      FROM public.trace_products p
      JOIN public.trace_client_relationships r ON r.producer_id = p.producer_id
      WHERE p.batch_id = trace_events.product_id
        AND r.trace_client_id = auth.uid()
    )
  );

-- ---------------------------------------------------------------------------
-- 4. No INSERT/UPDATE/DELETE policy changes needed for trace_client.
--    Verified: trace_client has never had a write policy on trace_products or
--    trace_events (only field_agents can INSERT, only admins have ALL) — RLS
--    denies by default with no matching policy, so write access was already
--    correctly restricted. This migration only touches the SELECT policies
--    that were actually wrong.
-- ---------------------------------------------------------------------------
