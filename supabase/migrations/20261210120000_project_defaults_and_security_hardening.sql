-- Ensure all project pages have six editable qualitative metric defaults.
-- Existing custom metrics and all project records remain unchanged.
ALTER TABLE public.project
  ADD CONSTRAINT project_metrics_nonempty_values_check
  CHECK (
    CASE
      WHEN metrics IS NULL THEN true
      WHEN jsonb_typeof(metrics) IS DISTINCT FROM 'array' THEN false
      WHEN jsonb_array_length(metrics) <> 6 THEN false
      ELSE (
      (metrics -> 0 ->> 'title') ~ '[^[:space:]]'
      AND (metrics -> 0 ->> 'description') ~ '[^[:space:]]'
      AND (metrics -> 1 ->> 'title') ~ '[^[:space:]]'
      AND (metrics -> 1 ->> 'description') ~ '[^[:space:]]'
      AND (metrics -> 2 ->> 'title') ~ '[^[:space:]]'
      AND (metrics -> 2 ->> 'description') ~ '[^[:space:]]'
      AND (metrics -> 3 ->> 'title') ~ '[^[:space:]]'
      AND (metrics -> 3 ->> 'description') ~ '[^[:space:]]'
      AND (metrics -> 4 ->> 'title') ~ '[^[:space:]]'
      AND (metrics -> 4 ->> 'description') ~ '[^[:space:]]'
      AND (metrics -> 5 ->> 'title') ~ '[^[:space:]]'
      AND (metrics -> 5 ->> 'description') ~ '[^[:space:]]'
      ) IS TRUE
    END
  );

-- Blog status is currently an article type, not a publication state. Add an
-- explicit visibility field defaulting true so existing/public behavior stays
-- public until an administrator deliberately saves a draft.
ALTER TABLE public.blog
  ADD COLUMN IF NOT EXISTS is_published boolean NOT NULL DEFAULT true;

CREATE INDEX IF NOT EXISTS blog_published_created_at_idx
  ON public.blog (created_at DESC)
  WHERE is_published = true;

-- Restrict exposed portfolio tables. Public rows are the completed projects,
-- published articles, and singleton contact/download settings row (id=1).
ALTER TABLE public.project ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog ENABLE ROW LEVEL SECURITY;
ALTER TABLE public."Contents" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS project_admin_manage ON public.project;
DROP POLICY IF EXISTS project_public_read_completed ON public.project;
DROP POLICY IF EXISTS project_public_or_admin_read ON public.project;
DROP POLICY IF EXISTS project_admin_insert ON public.project;
DROP POLICY IF EXISTS project_admin_update ON public.project;
DROP POLICY IF EXISTS project_admin_delete ON public.project;
CREATE POLICY project_public_or_admin_read
  ON public.project FOR SELECT TO anon, authenticated
  USING (
    status = 'Completed'
    OR ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
CREATE POLICY project_admin_insert
  ON public.project FOR INSERT TO authenticated
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY project_admin_update
  ON public.project FOR UPDATE TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY project_admin_delete
  ON public.project FOR DELETE TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS blog_public_read_published ON public.blog;
DROP POLICY IF EXISTS blog_admin_manage ON public.blog;
DROP POLICY IF EXISTS blog_public_or_admin_read ON public.blog;
DROP POLICY IF EXISTS blog_admin_insert ON public.blog;
DROP POLICY IF EXISTS blog_admin_update ON public.blog;
DROP POLICY IF EXISTS blog_admin_delete ON public.blog;
CREATE POLICY blog_public_or_admin_read
  ON public.blog FOR SELECT TO anon, authenticated
  USING (
    is_published = true
    OR ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
CREATE POLICY blog_admin_insert
  ON public.blog FOR INSERT TO authenticated
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY blog_admin_update
  ON public.blog FOR UPDATE TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY blog_admin_delete
  ON public.blog FOR DELETE TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS contents_public_read_singleton ON public."Contents";
DROP POLICY IF EXISTS contents_admin_manage ON public."Contents";
DROP POLICY IF EXISTS contents_public_or_admin_read ON public."Contents";
DROP POLICY IF EXISTS contents_admin_insert ON public."Contents";
DROP POLICY IF EXISTS contents_admin_update ON public."Contents";
DROP POLICY IF EXISTS contents_admin_delete ON public."Contents";
CREATE POLICY contents_public_or_admin_read
  ON public."Contents" FOR SELECT TO anon, authenticated
  USING (
    id = 1
    OR ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
CREATE POLICY contents_admin_insert
  ON public."Contents" FOR INSERT TO authenticated
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY contents_admin_update
  ON public."Contents" FOR UPDATE TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');
CREATE POLICY contents_admin_delete
  ON public."Contents" FOR DELETE TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- Remove broad table privileges then grant only what the public application
-- actually needs. RLS remains the row-level authorization boundary.
REVOKE ALL PRIVILEGES ON TABLE public.project, public.blog, public."Contents" FROM anon, authenticated;
GRANT SELECT ON TABLE public.project, public.blog TO anon, authenticated;
GRANT SELECT (id, "Email", "Phone", "Downloads") ON TABLE public."Contents" TO anon;
GRANT SELECT ON TABLE public."Contents" TO authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE public.project, public.blog, public."Contents" TO authenticated;

-- Prevent future public-schema objects created by repo migrations (postgres)
-- from inheriting broad API grants. The connected DB role cannot alter the
-- separate supabase_admin default ACL; current API tables are explicitly fixed.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON TABLES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON SEQUENCES FROM anon, authenticated;
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC, anon, authenticated;

-- Keep the existing public bucket and its 45 objects readable by URL. Restrict
-- listing and all bucket/object management to the server-managed admin claim.
UPDATE storage.buckets
SET file_size_limit = 10485760,
    allowed_mime_types = ARRAY[
      'image/png', 'image/jpeg', 'image/webp', 'image/avif', 'image/gif',
      'application/pdf'
    ]
WHERE id = 'my-bucket';

DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON storage.buckets;
DROP POLICY IF EXISTS portfolio_admin_storage_buckets ON storage.buckets;
CREATE POLICY portfolio_admin_storage_buckets
  ON storage.buckets FOR ALL TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

DROP POLICY IF EXISTS "Enable insert for authenticated users only" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated uploads vifspp_0 eobeaz_0" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated uploads vifspp_0 eobeaz_1" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated uploads vifspp_0 eobeaz_2" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated uploads vifspp_0 eobeaz_3" ON storage.objects;
DROP POLICY IF EXISTS "Give users authenticated access to folder 1ffg0o eobeaz_0" ON storage.objects;
DROP POLICY IF EXISTS "Give users authenticated access to folder 1ffg0oo_ eobeaz_0" ON storage.objects;
DROP POLICY IF EXISTS portfolio_admin_storage_objects ON storage.objects;
CREATE POLICY portfolio_admin_storage_objects
  ON storage.objects FOR ALL TO authenticated
  USING (
    bucket_id = 'my-bucket'
    AND ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  )
  WITH CHECK (
    bucket_id = 'my-bucket'
    AND ((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin'
  );
