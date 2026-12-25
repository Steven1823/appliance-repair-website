CREATE TABLE "public"."product_images" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id" uuid                     NOT NULL,
  "url"        text                     NOT NULL,
  "alt_text"   text,
  "sort_order" integer                  NOT NULL DEFAULT 0,
  "is_primary" boolean                  NOT NULL DEFAULT false,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "product_images_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_images_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

ALTER TABLE "public"."product_images"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX product_one_primary_image ON public.product_images USING btree (product_id)
  WHERE is_primary;

CREATE POLICY "product_images_public_read" ON "public"."product_images"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_images.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_images" FROM "anon";

GRANT SELECT ON TABLE "public"."product_images" TO "anon";

REVOKE ALL ON TABLE "public"."product_images" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_images" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_images" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_images" TO "postgres";

REVOKE ALL ON TABLE "public"."product_images" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_images" TO "service_role";

CREATE POLICY "admin_manage_product_images" ON public.product_images
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "public"."product_images" TO "authenticated";
