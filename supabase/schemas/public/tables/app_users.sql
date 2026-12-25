CREATE TABLE "public"."app_users" (
  "id"           uuid                     NOT NULL,
  "display_name" text                     NOT NULL,
  "status"       text                     NOT NULL DEFAULT 'active'::text,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "archived_at"  timestamp with time zone,
  CONSTRAINT "app_users_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE RESTRICT,
  CONSTRAINT "app_users_pkey" PRIMARY KEY (id),
  CONSTRAINT "app_users_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'suspended'::text, 'disabled'::text])))
);

ALTER TABLE "public"."app_users"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER app_users_set_updated_at
  BEFORE UPDATE ON public.app_users
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

REVOKE ALL ON TABLE "public"."app_users" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."app_users" TO "postgres";

REVOKE ALL ON TABLE "public"."app_users" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."app_users" TO "service_role";

REVOKE ALL ON TABLE "public"."app_users" FROM "anon", "authenticated";
