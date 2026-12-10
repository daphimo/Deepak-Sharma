-- Project metrics stay optional for existing records. When present, store six
-- fixed-position title/description objects so empty slots do not shift connectors.
ALTER TABLE public.project
  ADD COLUMN IF NOT EXISTS metrics jsonb;

ALTER TABLE public.project
  ADD CONSTRAINT project_metrics_shape_check
  CHECK (
    CASE
      WHEN metrics IS NULL THEN true
      WHEN jsonb_typeof(metrics) IS DISTINCT FROM 'array' THEN false
      WHEN jsonb_array_length(metrics) <> 6 THEN false
      ELSE (
      CASE
        WHEN jsonb_typeof(metrics -> 0) IS DISTINCT FROM 'object' THEN false
        ELSE metrics -> 0 = jsonb_build_object(
            'title', metrics -> 0 -> 'title',
            'description', metrics -> 0 -> 'description'
          )
          AND jsonb_typeof(metrics -> 0 -> 'title') = 'string'
          AND char_length(metrics -> 0 ->> 'title') <= 32
          AND jsonb_typeof(metrics -> 0 -> 'description') = 'string'
          AND char_length(metrics -> 0 ->> 'description') <= 60
      END
        AND       CASE
        WHEN jsonb_typeof(metrics -> 1) IS DISTINCT FROM 'object' THEN false
        ELSE metrics -> 1 = jsonb_build_object(
            'title', metrics -> 1 -> 'title',
            'description', metrics -> 1 -> 'description'
          )
          AND jsonb_typeof(metrics -> 1 -> 'title') = 'string'
          AND char_length(metrics -> 1 ->> 'title') <= 32
          AND jsonb_typeof(metrics -> 1 -> 'description') = 'string'
          AND char_length(metrics -> 1 ->> 'description') <= 60
      END
        AND       CASE
        WHEN jsonb_typeof(metrics -> 2) IS DISTINCT FROM 'object' THEN false
        ELSE metrics -> 2 = jsonb_build_object(
            'title', metrics -> 2 -> 'title',
            'description', metrics -> 2 -> 'description'
          )
          AND jsonb_typeof(metrics -> 2 -> 'title') = 'string'
          AND char_length(metrics -> 2 ->> 'title') <= 32
          AND jsonb_typeof(metrics -> 2 -> 'description') = 'string'
          AND char_length(metrics -> 2 ->> 'description') <= 60
      END
        AND       CASE
        WHEN jsonb_typeof(metrics -> 3) IS DISTINCT FROM 'object' THEN false
        ELSE metrics -> 3 = jsonb_build_object(
            'title', metrics -> 3 -> 'title',
            'description', metrics -> 3 -> 'description'
          )
          AND jsonb_typeof(metrics -> 3 -> 'title') = 'string'
          AND char_length(metrics -> 3 ->> 'title') <= 32
          AND jsonb_typeof(metrics -> 3 -> 'description') = 'string'
          AND char_length(metrics -> 3 ->> 'description') <= 60
      END
        AND       CASE
        WHEN jsonb_typeof(metrics -> 4) IS DISTINCT FROM 'object' THEN false
        ELSE metrics -> 4 = jsonb_build_object(
            'title', metrics -> 4 -> 'title',
            'description', metrics -> 4 -> 'description'
          )
          AND jsonb_typeof(metrics -> 4 -> 'title') = 'string'
          AND char_length(metrics -> 4 ->> 'title') <= 32
          AND jsonb_typeof(metrics -> 4 -> 'description') = 'string'
          AND char_length(metrics -> 4 ->> 'description') <= 60
      END
        AND       CASE
        WHEN jsonb_typeof(metrics -> 5) IS DISTINCT FROM 'object' THEN false
        ELSE metrics -> 5 = jsonb_build_object(
            'title', metrics -> 5 -> 'title',
            'description', metrics -> 5 -> 'description'
          )
          AND jsonb_typeof(metrics -> 5 -> 'title') = 'string'
          AND char_length(metrics -> 5 ->> 'title') <= 32
          AND jsonb_typeof(metrics -> 5 -> 'description') = 'string'
          AND char_length(metrics -> 5 ->> 'description') <= 60
      END
      ) IS TRUE
    END
  );

-- The public portfolio may read completed projects. Only users with the
-- server-managed app_metadata role can see drafts or modify project records.
ALTER TABLE public.project ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS project_public_read_completed ON public.project;
CREATE POLICY project_public_read_completed
  ON public.project
  FOR SELECT
  TO anon, authenticated
  USING (status = 'Completed');

DROP POLICY IF EXISTS project_admin_manage ON public.project;
CREATE POLICY project_admin_manage
  ON public.project
  FOR ALL
  TO authenticated
  USING (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin')
  WITH CHECK (((SELECT auth.jwt()) -> 'app_metadata' ->> 'role') = 'admin');

-- The connected project currently has one active Auth account and no app role.
-- Bootstrap that sole existing account as the portfolio administrator; avoid
-- granting an admin role automatically if this project gains multiple accounts.
DO $$
DECLARE
  active_auth_users bigint;
BEGIN
  SELECT count(*) INTO active_auth_users
  FROM auth.users
  WHERE deleted_at IS NULL;

  IF active_auth_users = 1 THEN
    UPDATE auth.users
    SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
    WHERE id = (
      SELECT id FROM auth.users WHERE deleted_at IS NULL LIMIT 1
    )
    AND raw_app_meta_data ->> 'role' IS NULL;
  END IF;
END;
$$;
