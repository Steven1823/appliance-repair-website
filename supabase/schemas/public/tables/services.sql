CREATE TABLE "public"."services" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"             text                     NOT NULL,
  "description"      text,
  "duration_minutes" integer                  NOT NULL,
  "buffer_minutes"   integer                  NOT NULL DEFAULT 0,
  "status"           text                     NOT NULL DEFAULT 'active'::text,
  "created_at"       timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "services_buffer_minutes_check" CHECK ((buffer_minutes >= 0)),
  CONSTRAINT "services_duration_minutes_check" CHECK ((duration_minutes > 0)),
  CONSTRAINT "services_pkey" PRIMARY KEY (id),
  CONSTRAINT "services_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'inactive'::text])))
);

ALTER TABLE "public"."services"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER services_set_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "services_public_read" ON "public"."services"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((status = 'active'::text));

REVOKE ALL ON TABLE "public"."services" FROM "anon";

GRANT SELECT ON TABLE "public"."services" TO "anon";

REVOKE ALL ON TABLE "public"."services" FROM "authenticated";

GRANT SELECT ON TABLE "public"."services" TO "authenticated";

REVOKE ALL ON TABLE "public"."services" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."services" TO "postgres";

REVOKE ALL ON TABLE "public"."services" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."services" TO "service_role";
