CREATE TABLE "public"."website_settings" (
  "key"        text                     NOT NULL,
  "value"      jsonb                    NOT NULL,
  "updated_by" uuid,
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "website_settings_pkey" PRIMARY KEY (key),
  CONSTRAINT "website_settings_updated_by_fkey" FOREIGN KEY (updated_by) REFERENCES public.app_users(id) ON DELETE SET NULL
);

ALTER TABLE "public"."website_settings"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."website_settings" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."website_settings" TO "postgres";

REVOKE ALL ON TABLE "public"."website_settings" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."website_settings" TO "service_role";

REVOKE ALL ON TABLE "public"."website_settings" FROM "anon", "authenticated";
