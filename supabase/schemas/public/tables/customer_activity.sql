CREATE TABLE "public"."customer_activity" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id" uuid                     NOT NULL,
  "event_type"  text                     NOT NULL,
  "details"     jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "customer_activity_pkey" PRIMARY KEY (id),
  CONSTRAINT "customer_activity_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."customer_activity"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."customer_activity" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customer_activity" TO "postgres";

REVOKE ALL ON TABLE "public"."customer_activity" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customer_activity" TO "service_role";

REVOKE ALL ON TABLE "public"."customer_activity" FROM "anon", "authenticated";
