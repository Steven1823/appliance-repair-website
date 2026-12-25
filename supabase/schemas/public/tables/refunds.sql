CREATE TABLE "public"."refunds" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "payment_id"         uuid                     NOT NULL,
  "amount"             numeric(12,2)            NOT NULL,
  "reason"             text,
  "provider_reference" text,
  "status"             text                     NOT NULL DEFAULT 'requested'::text,
  "created_at"         timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "refunds_amount_check" CHECK ((amount > (0)::numeric)),
  CONSTRAINT "refunds_payment_id_fkey" FOREIGN KEY (payment_id) REFERENCES public.payments(id) ON DELETE RESTRICT,
  CONSTRAINT "refunds_pkey" PRIMARY KEY (id),
  CONSTRAINT "refunds_status_check" CHECK ((status = ANY (ARRAY['requested'::text, 'pending'::text, 'succeeded'::text, 'failed'::text])))
);

ALTER TABLE "public"."refunds"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."refunds" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."refunds" TO "postgres";

REVOKE ALL ON TABLE "public"."refunds" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."refunds" TO "service_role";

REVOKE ALL ON TABLE "public"."refunds" FROM "anon", "authenticated";
