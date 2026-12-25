CREATE TABLE "public"."payments" (
  "id"                  uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_id"            uuid                     NOT NULL,
  "provider"            text                     NOT NULL,
  "status"              text                     NOT NULL DEFAULT 'initiated'::text,
  "amount"              numeric(12,2)            NOT NULL,
  "currency"            character(3)             NOT NULL DEFAULT 'KES'::bpchar,
  "provider_reference"  text,
  "verification_status" text                     NOT NULL DEFAULT 'unverified'::text,
  "created_at"          timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"          timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "payments_amount_check" CHECK ((amount > (0)::numeric)),
  CONSTRAINT "payments_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT,
  CONSTRAINT "payments_pkey" PRIMARY KEY (id),
  CONSTRAINT "payments_provider_check" CHECK ((provider = ANY (ARRAY['mpesa'::text, 'bank_transfer'::text, 'cash_on_delivery'::text, 'card'::text, 'other'::text]))),
  CONSTRAINT "payments_status_check"
    CHECK ((status = ANY (ARRAY['initiated'::text, 'pending'::text, 'verified'::text, 'failed'::text, 'cancelled'::text, 'refunded'::text, 'partially_refunded'::text]))),
  CONSTRAINT "payments_verification_status_check" CHECK ((verification_status = ANY (ARRAY['unverified'::text, 'verified'::text, 'rejected'::text])))
);

ALTER TABLE "public"."payments"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX payments_provider_reference_unique ON public.payments USING btree (PROVIDER, provider_reference)
  WHERE (provider_reference IS NOT NULL);

CREATE TRIGGER payments_set_updated_at
  BEFORE UPDATE ON public.payments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "payments_read_self" ON "public"."payments"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.orders o
     JOIN public.customers c ON ((c.id = o.customer_id)))
  WHERE ((o.id = payments.order_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."payments" FROM "authenticated";

GRANT SELECT ON TABLE "public"."payments" TO "authenticated";

REVOKE ALL ON TABLE "public"."payments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."payments" TO "postgres";

REVOKE ALL ON TABLE "public"."payments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."payments" TO "service_role";

REVOKE ALL ON TABLE "public"."payments" FROM "anon";
