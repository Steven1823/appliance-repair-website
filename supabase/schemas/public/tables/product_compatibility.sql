CREATE TABLE "public"."product_compatibility" (
  "id"                   uuid NOT NULL DEFAULT gen_random_uuid(),
  "product_id"           uuid NOT NULL,
  "vehicle_year_id"      uuid NOT NULL,
  "engine_specification" text,
  "notes"                text,
  CONSTRAINT "product_compatibility_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_compatibility_product_id_vehicle_year_id_engine_spe_key" UNIQUE (product_id, vehicle_year_id, engine_specification),
  CONSTRAINT "product_compatibility_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE,
  CONSTRAINT "product_compatibility_vehicle_year_id_fkey" FOREIGN KEY (vehicle_year_id) REFERENCES public.vehicle_years(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."product_compatibility"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "compatibility_public_read" ON "public"."product_compatibility"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_compatibility.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "anon";

GRANT SELECT ON TABLE "public"."product_compatibility" TO "anon";

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_compatibility" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_compatibility" TO "postgres";

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_compatibility" TO "service_role";
