CREATE TABLE "public"."product_reviews" (
  "id"                uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"        uuid                     NOT NULL,
  "customer_id"       uuid,
  "order_item_id"     uuid,
  "rating"            smallint                 NOT NULL,
  "title"             text,
  "body"              text,
  "verified_purchase" boolean                  NOT NULL DEFAULT false,
  "moderation_status" text                     NOT NULL DEFAULT 'pending'::text,
  "created_at"        timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "product_reviews_check" CHECK (((customer_id IS NOT NULL) OR (order_item_id IS NOT NULL))),
  CONSTRAINT "product_reviews_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "product_reviews_moderation_status_check" CHECK ((moderation_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text]))),
  CONSTRAINT "product_reviews_order_item_id_fkey" FOREIGN KEY (order_item_id) REFERENCES public.order_items(id) ON DELETE RESTRICT,
  CONSTRAINT "product_reviews_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_reviews_rating_check" CHECK (((rating >= 1) AND (rating <= 5))),
  CONSTRAINT "product_reviews_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."product_reviews"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reviews_public_read" ON "public"."product_reviews"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((moderation_status = 'approved'::text));

REVOKE ALL ON TABLE "public"."product_reviews" FROM "anon";

GRANT SELECT ON TABLE "public"."product_reviews" TO "anon";

REVOKE ALL ON TABLE "public"."product_reviews" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_reviews" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_reviews" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_reviews" TO "postgres";

REVOKE ALL ON TABLE "public"."product_reviews" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_reviews" TO "service_role";
