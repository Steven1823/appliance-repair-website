CREATE TABLE "public"."customer_addresses" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id"    uuid                     NOT NULL,
  "label"          text,
  "recipient_name" text                     NOT NULL,
  "phone"          text,
  "address_line1"  text                     NOT NULL,
  "address_line2"  text,
  "city"           text                     NOT NULL,
  "region"         text,
  "postal_code"    text,
  "country_code"   character(2)             NOT NULL DEFAULT 'KE'::bpchar,
  "is_default"     boolean                  NOT NULL DEFAULT false,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "customer_addresses_pkey" PRIMARY KEY (id),
  CONSTRAINT "customer_addresses_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."customer_addresses"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "customer_addresses_read_self" ON "public"."customer_addresses"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.customers c
  WHERE ((c.id = customer_addresses.customer_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "authenticated";

GRANT SELECT ON TABLE "public"."customer_addresses" TO "authenticated";

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customer_addresses" TO "postgres";

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customer_addresses" TO "service_role";

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "anon";
