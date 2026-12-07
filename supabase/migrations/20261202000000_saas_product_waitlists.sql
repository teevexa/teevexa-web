-- Two waitlist tables, one per currently in-development SaaS product (TeeFlow, TeeFleet).
-- Deliberately NOT one shared table with a "product" column — each product's waitlist is
-- its own table so signups for different products are never mixed, queried together by
-- accident, or at risk of a bug in one product's form leaking into another's data.
-- The pre-existing generic `public.waitlist_signups` table is untouched by this migration and
-- is not used by these product waitlists.
--
-- TeeConnect, TeeService, and TeeSchool were discontinued (decisions/discontinued-products.md
-- in the documentation repo) before this migration was ever applied to production — their
-- waitlist tables were never created live, so there is no data to migrate away from.

CREATE TABLE public.teeflow_waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.teeflow_waitlist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can join waitlist" ON public.teeflow_waitlist
FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view waitlist" ON public.teeflow_waitlist
FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'super_admin'::app_role));

CREATE TABLE public.teefleet_waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  role TEXT,
  message TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
ALTER TABLE public.teefleet_waitlist ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can join waitlist" ON public.teefleet_waitlist
FOR INSERT WITH CHECK (true);
CREATE POLICY "Admins can view waitlist" ON public.teefleet_waitlist
FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role) OR has_role(auth.uid(), 'super_admin'::app_role));
