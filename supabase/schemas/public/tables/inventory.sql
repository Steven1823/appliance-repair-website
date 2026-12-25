CREATE TABLE "public"."inventory" (
  "product_id"  uuid                     NOT NULL,
  "location_id" uuid                     NOT NULL,
  "quantity"    integer                  NOT NULL DEFAULT 0,
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "inventory_pkey" PRIMARY KEY (product_id, location_id),
  CONSTRAINT "inventory_quantity_check" CHECK ((quantity >= 0)),
  CONSTRAINT "inventory_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."inventory"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."inventory" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."inventory" TO "postgres";

REVOKE ALL ON TABLE "public"."inventory" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."inventory" TO "service_role";

REVOKE ALL ON TABLE "public"."inventory" FROM "anon", "authenticated";
