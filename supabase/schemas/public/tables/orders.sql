CREATE TABLE "public"."orders" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_number"       text                     NOT NULL,
  "customer_id"        uuid,
  "guest_name"         text,
  "guest_email"        text,
  "guest_phone"        text,
  "subtotal"           numeric(12,2)            NOT NULL,
  "discount"           numeric(12,2)            NOT NULL DEFAULT 0,
  "delivery_fee"       numeric(12,2)            NOT NULL DEFAULT 0,
  "tax"                numeric(12,2)            NOT NULL DEFAULT 0,
  "grand_total"        numeric(12,2)            NOT NULL,
  "currency"           character(3)             NOT NULL DEFAULT 'KES'::bpchar,
  "payment_status"     text                     NOT NULL DEFAULT 'unpaid'::text,
  "status"             text                     NOT NULL DEFAULT 'pending'::text,
  "delivery_method"    text,
  "tracking_reference" text,
  "created_at"         timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"         timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "orders_check" CHECK (((customer_id IS NOT NULL) OR (guest_email IS NOT NULL) OR (guest_phone IS NOT NULL))),
  CONSTRAINT "orders_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "orders_delivery_fee_check" CHECK ((delivery_fee >= (0)::numeric)),
  CONSTRAINT "orders_discount_check" CHECK ((discount >= (0)::numeric)),
  CONSTRAINT "orders_grand_total_check" CHECK ((grand_total >= (0)::numeric)),
  CONSTRAINT "orders_order_number_key" UNIQUE (order_number),
  CONSTRAINT "orders_payment_status_check"
    CHECK ((payment_status = ANY (ARRAY['unpaid'::text, 'pending'::text, 'paid'::text, 'partially_refunded'::text, 'refunded'::text, 'failed'::text]))),
  CONSTRAINT "orders_pkey" PRIMARY KEY (id),
  CONSTRAINT "orders_status_check"
    CHECK ((status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'processing'::text, 'shipped'::text, 'delivered'::text, 'cancelled'::text, 'returned'::text]))),
  CONSTRAINT "orders_subtotal_check" CHECK ((subtotal >= (0)::numeric)),
  CONSTRAINT "orders_tax_check" CHECK ((tax >= (0)::numeric))
);

ALTER TABLE "public"."orders"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX orders_customer_created_idx ON public.orders USING btree (customer_id, created_at DESC);

CREATE INDEX orders_status_created_idx ON public.orders USING btree (status, created_at DESC);

CREATE TRIGGER orders_set_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "orders_read_self" ON "public"."orders"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.customers c
  WHERE ((c.id = orders.customer_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."orders" FROM "authenticated";

GRANT SELECT ON TABLE "public"."orders" TO "authenticated";

REVOKE ALL ON TABLE "public"."orders" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."orders" TO "postgres";

REVOKE ALL ON TABLE "public"."orders" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."orders" TO "service_role";

REVOKE ALL ON TABLE "public"."orders" FROM "anon";
