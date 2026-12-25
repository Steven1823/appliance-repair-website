CREATE TABLE "public"."customers" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"     uuid,
  "full_name"   text                     NOT NULL,
  "email"       text,
  "phone"       text,
  "status"      text                     NOT NULL DEFAULT 'active'::text,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "archived_at" timestamp with time zone,
  CONSTRAINT "customers_pkey" PRIMARY KEY (id),
  CONSTRAINT "customers_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'blocked'::text, 'archived'::text]))),
  CONSTRAINT "customers_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL,
  CONSTRAINT "customers_user_id_key" UNIQUE (user_id)
);

ALTER TABLE "public"."customers"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX customers_email_unique_ci ON public.customers USING btree (lower(email))
  WHERE (email IS NOT NULL);

CREATE TRIGGER customers_set_updated_at
  BEFORE UPDATE ON public.customers
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "customers_read_self" ON "public"."customers"
  FOR SELECT
  TO "authenticated"
  USING ((user_id = auth.uid()));

REVOKE ALL ON TABLE "public"."customers" FROM "authenticated";

GRANT SELECT ON TABLE "public"."customers" TO "authenticated";

REVOKE ALL ON TABLE "public"."customers" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customers" TO "postgres";

REVOKE ALL ON TABLE "public"."customers" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customers" TO "service_role";

REVOKE ALL ON TABLE "public"."customers" FROM "anon";
