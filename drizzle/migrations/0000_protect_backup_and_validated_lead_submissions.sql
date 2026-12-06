ALTER TABLE public._bak_png_to_webp_20260826 ENABLE ROW LEVEL SECURITY;
DROP POLICY leads_anon_insert ON public.leads;

-- Regression checks for the selected access-control fixes; run after migration.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE n.nspname = 'public' AND c.relname = '_bak_png_to_webp_20260826'
      AND c.relrowsecurity
  ) THEN
    RAISE EXCEPTION 'Backup table must have row security enabled';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = '_bak_png_to_webp_20260826'
      AND roles && ARRAY['public', 'anon', 'authenticated']::name[]
  ) THEN
    RAISE EXCEPTION 'Backup table must not have client access policies';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'leads'
      AND cmd IN ('INSERT', 'ALL') AND roles && ARRAY['public', 'anon']::name[]
  ) THEN
    RAISE EXCEPTION 'Anonymous callers must not insert leads directly';
  END IF;
  IF EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'leads'
      AND cmd IN ('INSERT', 'ALL') AND btrim(with_check) = 'true'
  ) THEN
    RAISE EXCEPTION 'Lead insertion must not have an unconditional policy';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'public' AND tablename = 'leads'
      AND policyname = 'leads_staff_all' AND roles = ARRAY['authenticated']::name[]
      AND qual = 'is_staff()' AND with_check = 'is_staff()'
  ) THEN
    RAISE EXCEPTION 'Existing staff lead access must remain unchanged';
  END IF;
  IF NOT has_table_privilege('service_role', 'public.leads', 'INSERT') THEN
    RAISE EXCEPTION 'Validated server submissions must retain insertion access';
  END IF;
END
$$;