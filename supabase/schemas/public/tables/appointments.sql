CREATE TABLE "public"."appointments" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "service_id"  uuid                     NOT NULL,
  "customer_id" uuid,
  "guest_name"  text,
  "guest_email" text,
  "guest_phone" text,
  "starts_at"   timestamp with time zone NOT NULL,
  "ends_at"     timestamp with time zone NOT NULL,
  "status"      text                     NOT NULL DEFAULT 'pending'::text,
  "timezone"    text                     NOT NULL DEFAULT 'Africa/Nairobi'::text,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "appointments_check1" CHECK (((customer_id IS NOT NULL) OR (guest_email IS NOT NULL) OR (guest_phone IS NOT NULL))),
  CONSTRAINT "appointments_check" CHECK ((starts_at < ends_at)),
  CONSTRAINT "appointments_pkey" PRIMARY KEY (id),
  CONSTRAINT "appointments_service_id_tstzrange_excl" EXCLUDE USING gist (service_id WITH =, tstzrange(starts_at, ends_at, '[)'::text) WITH &&)
    WHERE ((status = ANY (ARRAY['pending'::text, 'confirmed'::text]))),
  CONSTRAINT "appointments_status_check" CHECK ((status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'completed'::text, 'cancelled'::text, 'no_show'::text]))),
  CONSTRAINT "appointments_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "appointments_service_id_fkey" FOREIGN KEY (service_id) REFERENCES public.services(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."appointments"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX appointments_start_status_idx ON public.appointments USING btree (starts_at, status);

CREATE TRIGGER appointments_set_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "appointments_read_self" ON "public"."appointments"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.customers c
  WHERE ((c.id = appointments.customer_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."appointments" FROM "authenticated";

GRANT SELECT ON TABLE "public"."appointments" TO "authenticated";

REVOKE ALL ON TABLE "public"."appointments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."appointments" TO "postgres";

REVOKE ALL ON TABLE "public"."appointments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."appointments" TO "service_role";

REVOKE ALL ON TABLE "public"."appointments" FROM "anon";
