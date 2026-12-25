CREATE TABLE "public"."stock_adjustments" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"     uuid                     NOT NULL,
  "location_id"    uuid                     NOT NULL,
  "quantity_delta" integer                  NOT NULL,
  "reason"         text                     NOT NULL,
  "approved_by"    uuid,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "stock_adjustments_approved_by_fkey" FOREIGN KEY (approved_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "stock_adjustments_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_adjustments_pkey" PRIMARY KEY (id),
  CONSTRAINT "stock_adjustments_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_adjustments_quantity_delta_check" CHECK ((quantity_delta <> 0))
);

ALTER TABLE "public"."stock_adjustments"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."stock_adjustments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."stock_adjustments" TO "postgres";

REVOKE ALL ON TABLE "public"."stock_adjustments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."stock_adjustments" TO "service_role";

REVOKE ALL ON TABLE "public"."stock_adjustments" FROM "anon", "authenticated";
