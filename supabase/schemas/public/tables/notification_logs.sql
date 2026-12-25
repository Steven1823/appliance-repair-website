CREATE TABLE "public"."notification_logs" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "notification_id"    uuid,
  "channel"            text                     NOT NULL,
  "provider_reference" text,
  "status"             text                     NOT NULL,
  "error_message"      text,
  "attempted_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "notification_logs_pkey" PRIMARY KEY (id),
  CONSTRAINT "notification_logs_status_check" CHECK ((status = ANY (ARRAY['queued'::text, 'sent'::text, 'failed'::text]))),
  CONSTRAINT "notification_logs_notification_id_fkey" FOREIGN KEY (notification_id) REFERENCES public.notifications(id) ON DELETE SET NULL
);

ALTER TABLE "public"."notification_logs"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."notification_logs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notification_logs" TO "postgres";

REVOKE ALL ON TABLE "public"."notification_logs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."notification_logs" TO "service_role";

REVOKE ALL ON TABLE "public"."notification_logs" FROM "anon", "authenticated";
