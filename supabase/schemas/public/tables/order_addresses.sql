CREATE TABLE "public"."order_addresses" (
  "id"             uuid         NOT NULL DEFAULT gen_random_uuid(),
  "order_id"       uuid         NOT NULL,
  "address_type"   text         NOT NULL,
  "recipient_name" text         NOT NULL,
  "phone"          text,
  "address_line1"  text         NOT NULL,
  "address_line2"  text,
  "city"           text         NOT NULL,
  "region"         text,
  "postal_code"    text,
  "country_code"   character(2) NOT NULL DEFAULT 'KE'::bpchar,
  CONSTRAINT "order_addresses_address_type_check" CHECK ((address_type = ANY (ARRAY['billing'::text, 'shipping'::text]))),
  CONSTRAINT "order_addresses_order_id_address_type_key" UNIQUE (order_id, address_type),
  CONSTRAINT "order_addresses_pkey" PRIMARY KEY (id),
  CONSTRAINT "order_addresses_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."order_addresses"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "order_addresses_read_self" ON "public"."order_addresses"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.orders o
     JOIN public.customers c ON ((c.id = o.customer_id)))
  WHERE ((o.id = order_addresses.order_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."order_addresses" FROM "authenticated";

GRANT SELECT ON TABLE "public"."order_addresses" TO "authenticated";

REVOKE ALL ON TABLE "public"."order_addresses" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."order_addresses" TO "postgres";

REVOKE ALL ON TABLE "public"."order_addresses" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."order_addresses" TO "service_role";

REVOKE ALL ON TABLE "public"."order_addresses" FROM "anon";
