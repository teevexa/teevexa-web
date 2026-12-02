-- Removes the case-studies/portfolio feature completely, per founder decision (2026-12-02):
-- Teevexa's own products already showcase its capability; a separate client-portfolio showcase
-- is not needed. The frontend pages, admin editor, and all routes referencing this feature have
-- already been removed from the codebase — this migration removes its remaining database footprint.
--
-- Safety note for whoever applies this: at the time this was written, zero case studies had ever
-- been published (confirmed directly against the live site before writing this migration) — but
-- this statement is destructive and irreversible. Re-confirm `select count(*) from case_studies`
-- is still 0 (or that nothing in it is worth keeping) before running this against production.

DROP TABLE IF EXISTS public.case_studies;

-- Storage objects must be removed before the bucket itself (a bucket row can't be deleted while
-- storage.objects still references it as a foreign key).
DELETE FROM storage.objects WHERE bucket_id = 'portfolio-images';
DELETE FROM storage.buckets WHERE id = 'portfolio-images';
