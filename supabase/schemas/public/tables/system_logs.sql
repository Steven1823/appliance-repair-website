CREATE TABLE "public"."system_logs" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "severity"   text                     NOT NULL,
  "event_type" text                     NOT NULL,
  "message"    text                     NOT NULL,
  "context"    jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "system_logs_pkey" PRIMARY KEY (id),
  CONSTRAINT "system_logs_severity_check" CHECK ((severity = ANY (ARRAY['debug'::text, 'info'::text, 'warning'::text, 'error'::text, 'critical'::text])))
);

ALTER TABLE "public"."system_logs"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."system_logs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."system_logs" TO "postgres";

REVOKE ALL ON TABLE "public"."system_logs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."system_logs" TO "service_role";

REVOKE ALL ON TABLE "public"."system_logs" FROM "anon", "authenticated";
