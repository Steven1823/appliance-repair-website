CREATE TABLE "public"."stock_receipts" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "receipt_number" text                     NOT NULL,
  "supplier_name"  text,
  "status"         text                     NOT NULL DEFAULT 'draft'::text,
  "received_by"    uuid,
  "received_at"    timestamp with time zone,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "stock_receipts_pkey" PRIMARY KEY (id),
  CONSTRAINT "stock_receipts_receipt_number_key" UNIQUE (receipt_number),
  CONSTRAINT "stock_receipts_received_by_fkey" FOREIGN KEY (received_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "stock_receipts_status_check" CHECK ((status = ANY (ARRAY['draft'::text, 'received'::text, 'cancelled'::text])))
);

ALTER TABLE "public"."stock_receipts"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."stock_receipts" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."stock_receipts" TO "postgres";

REVOKE ALL ON TABLE "public"."stock_receipts" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."stock_receipts" TO "service_role";

REVOKE ALL ON TABLE "public"."stock_receipts" FROM "anon", "authenticated";
