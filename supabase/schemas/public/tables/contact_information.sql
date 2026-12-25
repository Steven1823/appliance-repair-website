CREATE TABLE "public"."contact_information" (
  "id"            uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "label"         text                     NOT NULL,
  "email"         text,
  "phone"         text,
  "address"       jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "opening_hours" jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "is_public"     boolean                  NOT NULL DEFAULT true,
  "updated_at"    timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "contact_information_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."contact_information"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "contact_information_public_read" ON "public"."contact_information"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_public);

REVOKE ALL ON TABLE "public"."contact_information" FROM "anon";

GRANT SELECT ON TABLE "public"."contact_information" TO "anon";

REVOKE ALL ON TABLE "public"."contact_information" FROM "authenticated";

GRANT SELECT ON TABLE "public"."contact_information" TO "authenticated";

REVOKE ALL ON TABLE "public"."contact_information" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."contact_information" TO "postgres";

REVOKE ALL ON TABLE "public"."contact_information" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."contact_information" TO "service_role";
