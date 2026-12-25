CREATE TABLE "public"."product_categories" (
  "product_id"  uuid NOT NULL,
  "category_id" uuid NOT NULL,
  CONSTRAINT "product_categories_category_id_fkey" FOREIGN KEY (category_id) REFERENCES public.categories(id) ON DELETE RESTRICT,
  CONSTRAINT "product_categories_pkey" PRIMARY KEY (product_id, category_id),
  CONSTRAINT "product_categories_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

ALTER TABLE "public"."product_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "product_categories_public_read" ON "public"."product_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_categories.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."product_categories" TO "anon";

REVOKE ALL ON TABLE "public"."product_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."product_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_categories" TO "service_role";
