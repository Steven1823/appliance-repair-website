CREATE TABLE "public"."testimonials" (
  "id"                uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_name"     text                     NOT NULL,
  "quote"             text                     NOT NULL,
  "rating"            smallint,
  "is_featured"       boolean                  NOT NULL DEFAULT false,
  "moderation_status" text                     NOT NULL DEFAULT 'pending'::text,
  "created_at"        timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "testimonials_moderation_status_check" CHECK ((moderation_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text]))),
  CONSTRAINT "testimonials_pkey" PRIMARY KEY (id),
  CONSTRAINT "testimonials_rating_check" CHECK (((rating IS NULL) OR ((rating >= 1) AND (rating <= 5))))
);

ALTER TABLE "public"."testimonials"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "testimonials_public_read" ON "public"."testimonials"
  FOR SELECT
  TO "anon", "authenticated"
  USING (((moderation_status = 'approved'::text) AND is_featured));

REVOKE ALL ON TABLE "public"."testimonials" FROM "anon";

GRANT SELECT ON TABLE "public"."testimonials" TO "anon";

REVOKE ALL ON TABLE "public"."testimonials" FROM "authenticated";

GRANT SELECT ON TABLE "public"."testimonials" TO "authenticated";

REVOKE ALL ON TABLE "public"."testimonials" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."testimonials" TO "postgres";

REVOKE ALL ON TABLE "public"."testimonials" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."testimonials" TO "service_role";
