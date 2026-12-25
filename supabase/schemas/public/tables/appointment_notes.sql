CREATE TABLE "public"."appointment_notes" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "appointment_id" uuid                     NOT NULL,
  "note"           text                     NOT NULL,
  "is_private"     boolean                  NOT NULL DEFAULT true,
  "created_by"     uuid,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "appointment_notes_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "appointment_notes_pkey" PRIMARY KEY (id),
  CONSTRAINT "appointment_notes_appointment_id_fkey" FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."appointment_notes"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."appointment_notes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."appointment_notes" TO "postgres";

REVOKE ALL ON TABLE "public"."appointment_notes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."appointment_notes" TO "service_role";

REVOKE ALL ON TABLE "public"."appointment_notes" FROM "anon", "authenticated";
