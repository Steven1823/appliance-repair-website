CREATE TABLE "public"."appointment_status_history" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "appointment_id" uuid                     NOT NULL,
  "old_status"     text,
  "new_status"     text                     NOT NULL,
  "changed_by"     uuid,
  "reason"         text,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "appointment_status_history_changed_by_fkey" FOREIGN KEY (changed_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "appointment_status_history_pkey" PRIMARY KEY (id),
  CONSTRAINT "appointment_status_history_appointment_id_fkey" FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."appointment_status_history"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."appointment_status_history" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."appointment_status_history" TO "postgres";

REVOKE ALL ON TABLE "public"."appointment_status_history" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."appointment_status_history" TO "service_role";

REVOKE ALL ON TABLE "public"."appointment_status_history" FROM "anon", "authenticated";
