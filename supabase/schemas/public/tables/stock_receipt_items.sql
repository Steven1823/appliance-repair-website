CREATE TABLE "public"."stock_receipt_items" (
  "id"          uuid          NOT NULL DEFAULT gen_random_uuid(),
  "receipt_id"  uuid          NOT NULL,
  "product_id"  uuid          NOT NULL,
  "location_id" uuid          NOT NULL,
  "quantity"    integer       NOT NULL,
  "unit_cost"   numeric(12,2),
  CONSTRAINT "stock_receipt_items_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_receipt_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "stock_receipt_items_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_receipt_items_quantity_check" CHECK ((quantity > 0)),
  CONSTRAINT "stock_receipt_items_unit_cost_check" CHECK ((unit_cost >= (0)::numeric)),
  CONSTRAINT "stock_receipt_items_receipt_id_fkey" FOREIGN KEY (receipt_id) REFERENCES public.stock_receipts(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."stock_receipt_items"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."stock_receipt_items" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."stock_receipt_items" TO "postgres";

REVOKE ALL ON TABLE "public"."stock_receipt_items" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."stock_receipt_items" TO "service_role";

REVOKE ALL ON TABLE "public"."stock_receipt_items" FROM "anon", "authenticated";
