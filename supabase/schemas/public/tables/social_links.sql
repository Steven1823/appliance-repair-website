CREATE TABLE "public"."social_links" (
  "id"         uuid    NOT NULL DEFAULT gen_random_uuid(),
  "platform"   text    NOT NULL,
  "url"        text    NOT NULL,
  "sort_order" integer NOT NULL DEFAULT 0,
  "is_active"  boolean NOT NULL DEFAULT true,
  CONSTRAINT "social_links_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."social_links"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "social_links_public_read" ON "public"."social_links"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_active);

REVOKE ALL ON TABLE "public"."social_links" FROM "anon";

GRANT SELECT ON TABLE "public"."social_links" TO "anon";

REVOKE ALL ON TABLE "public"."social_links" FROM "authenticated";

GRANT SELECT ON TABLE "public"."social_links" TO "authenticated";

REVOKE ALL ON TABLE "public"."social_links" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."social_links" TO "postgres";

REVOKE ALL ON TABLE "public"."social_links" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."social_links" TO "service_role";
