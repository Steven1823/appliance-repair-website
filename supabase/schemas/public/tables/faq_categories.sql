CREATE TABLE "public"."faq_categories" (
  "id"         uuid    NOT NULL DEFAULT gen_random_uuid(),
  "name"       text    NOT NULL,
  "sort_order" integer NOT NULL DEFAULT 0,
  "is_active"  boolean NOT NULL DEFAULT true,
  CONSTRAINT "faq_categories_name_key" UNIQUE (name),
  CONSTRAINT "faq_categories_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."faq_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "faq_categories_public_read" ON "public"."faq_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((is_active AND (EXISTS ( SELECT 1
   FROM public.faqs f
  WHERE ((f.category_id = faq_categories.id) AND f.is_published)))));

REVOKE ALL ON TABLE "public"."faq_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."faq_categories" TO "anon";

REVOKE ALL ON TABLE "public"."faq_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."faq_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."faq_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."faq_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."faq_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."faq_categories" TO "service_role";
