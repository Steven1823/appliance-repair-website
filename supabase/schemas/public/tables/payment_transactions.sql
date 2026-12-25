CREATE TABLE "public"."payment_transactions" (
  "id"                      uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "payment_id"              uuid                     NOT NULL,
  "transaction_type"        text                     NOT NULL,
  "provider_transaction_id" text,
  "amount"                  numeric(12,2)            NOT NULL,
  "status"                  text                     NOT NULL,
  "payload"                 jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "occurred_at"             timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "payment_transactions_amount_check" CHECK ((amount >= (0)::numeric)),
  CONSTRAINT "payment_transactions_pkey" PRIMARY KEY (id),
  CONSTRAINT "payment_transactions_payment_id_fkey" FOREIGN KEY (payment_id) REFERENCES public.payments(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."payment_transactions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."payment_transactions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."payment_transactions" TO "postgres";

REVOKE ALL ON TABLE "public"."payment_transactions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."payment_transactions" TO "service_role";

REVOKE ALL ON TABLE "public"."payment_transactions" FROM "anon", "authenticated";
