CREATE TABLE "public"."customer_notes" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id" uuid                     NOT NULL,
  "note"        text                     NOT NULL,
  "created_by"  uuid,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "customer_notes_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "customer_notes_pkey" PRIMARY KEY (id),
  CONSTRAINT "customer_notes_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."customer_notes"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."customer_notes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customer_notes" TO "postgres";

REVOKE ALL ON TABLE "public"."customer_notes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customer_notes" TO "service_role";

REVOKE ALL ON TABLE "public"."customer_notes" FROM "anon", "authenticated";
