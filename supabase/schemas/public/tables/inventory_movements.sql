CREATE TABLE "public"."inventory_movements" (
  "id"                uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"        uuid                     NOT NULL,
  "location_id"       uuid                     NOT NULL,
  "receipt_id"        uuid,
  "order_id"          uuid,
  "previous_quantity" integer                  NOT NULL,
  "quantity_changed"  integer                  NOT NULL,
  "new_quantity"      integer                  NOT NULL,
  "movement_type"     text                     NOT NULL,
  "reason"            text                     NOT NULL,
  "actor_id"          uuid,
  "created_at"        timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "inventory_movements_actor_id_fkey" FOREIGN KEY (actor_id) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "inventory_movements_check" CHECK ((new_quantity = (previous_quantity + quantity_changed))),
  CONSTRAINT "inventory_movements_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_movements_movement_type_check"
    CHECK ((movement_type = ANY (ARRAY['receipt'::text, 'sale'::text, 'return'::text, 'damage'::text, 'adjustment'::text, 'transfer_in'::text, 'transfer_out'::text]))),
  CONSTRAINT "inventory_movements_new_quantity_check" CHECK ((new_quantity >= 0)),
  CONSTRAINT "inventory_movements_pkey" PRIMARY KEY (id),
  CONSTRAINT "inventory_movements_previous_quantity_check" CHECK ((previous_quantity >= 0)),
  CONSTRAINT "inventory_movements_quantity_changed_check" CHECK ((quantity_changed <> 0)),
  CONSTRAINT "inventory_movements_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_movements_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_movements_receipt_id_fkey" FOREIGN KEY (receipt_id) REFERENCES public.stock_receipts(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."inventory_movements"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX inventory_movements_product_created_idx ON public.inventory_movements USING btree (product_id, created_at DESC);

REVOKE ALL ON TABLE "public"."inventory_movements" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."inventory_movements" TO "postgres";

REVOKE ALL ON TABLE "public"."inventory_movements" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."inventory_movements" TO "service_role";

REVOKE ALL ON TABLE "public"."inventory_movements" FROM "anon", "authenticated";
