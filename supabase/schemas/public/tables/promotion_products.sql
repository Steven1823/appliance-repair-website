CREATE TABLE "public"."promotion_products" (
  "promotion_id" uuid NOT NULL,
  "product_id"   uuid NOT NULL,
  CONSTRAINT "promotion_products_pkey" PRIMARY KEY (promotion_id, product_id),
  CONSTRAINT "promotion_products_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE,
  CONSTRAINT "promotion_products_promotion_id_fkey" FOREIGN KEY (promotion_id) REFERENCES public.promotions(id) ON DELETE CASCADE
);

ALTER TABLE "public"."promotion_products"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."promotion_products" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."promotion_products" TO "postgres";

REVOKE ALL ON TABLE "public"."promotion_products" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."promotion_products" TO "service_role";

REVOKE ALL ON TABLE "public"."promotion_products" FROM "anon", "authenticated";
