CREATE TABLE "public"."announcement_banners" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "title"      text                     NOT NULL,
  "message"    text                     NOT NULL,
  "href"       text,
  "starts_at"  timestamp with time zone,
  "ends_at"    timestamp with time zone,
  "is_active"  boolean                  NOT NULL DEFAULT true,
  "sort_order" integer                  NOT NULL DEFAULT 0,
  CONSTRAINT "announcement_banners_check" CHECK (((ends_at IS NULL) OR (starts_at IS NULL) OR (ends_at > starts_at))),
  CONSTRAINT "announcement_banners_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."announcement_banners"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "announcement_banners_public_read" ON "public"."announcement_banners"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((is_active AND ((starts_at IS NULL) OR (starts_at <= now())) AND ((ends_at IS NULL) OR (ends_at > now()))));

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "anon";

GRANT SELECT ON TABLE "public"."announcement_banners" TO "anon";

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "authenticated";

GRANT SELECT ON TABLE "public"."announcement_banners" TO "authenticated";

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."announcement_banners" TO "postgres";

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."announcement_banners" TO "service_role";
