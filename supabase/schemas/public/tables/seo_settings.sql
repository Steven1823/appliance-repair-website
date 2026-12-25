CREATE TABLE "public"."seo_settings" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "resource_type"    text                     NOT NULL,
  "resource_id"      uuid,
  "title"            text,
  "description"      text,
  "canonical_url"    text,
  "robots_directive" text                     NOT NULL DEFAULT 'index,follow'::text,
  "updated_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "seo_settings_pkey" PRIMARY KEY (id),
  CONSTRAINT "seo_settings_resource_type_resource_id_key" UNIQUE (resource_type, resource_id)
);

ALTER TABLE "public"."seo_settings"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."seo_settings" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."seo_settings" TO "postgres";

REVOKE ALL ON TABLE "public"."seo_settings" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."seo_settings" TO "service_role";

REVOKE ALL ON TABLE "public"."seo_settings" FROM "anon", "authenticated";
