CREATE OR REPLACE FUNCTION public.has_app_role (
  required_code text
)
  RETURNS boolean
  LANGUAGE sql
  STABLE
  SECURITY DEFINER
  SET search_path TO 'public', 'pg_temp'
  AS $function$ SELECT EXISTS(SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id WHERE ur.user_id=auth.uid() AND r.code=required_code) $function$;

REVOKE ALL ON FUNCTION "public"."has_app_role"(text) FROM PUBLIC, "anon", "service_role";

GRANT EXECUTE ON FUNCTION "public"."has_app_role"(text) TO "authenticated";

REVOKE ALL ON FUNCTION "public"."has_app_role"(text) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."has_app_role"(text) TO "postgres";
