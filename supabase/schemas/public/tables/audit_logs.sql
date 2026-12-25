CREATE TABLE "public"."audit_logs" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "actor_id"         uuid,
  "action"           text                     NOT NULL,
  "entity_type"      text                     NOT NULL,
  "entity_id"        text,
  "previous_values"  jsonb,
  "new_values"       jsonb,
  "request_metadata" jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "created_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "audit_logs_actor_id_fkey" FOREIGN KEY (actor_id) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "audit_logs_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."audit_logs"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX audit_logs_entity_idx ON public.audit_logs USING btree (entity_type, entity_id, created_at DESC);

REVOKE ALL ON TABLE "public"."audit_logs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."audit_logs" TO "postgres";

REVOKE ALL ON TABLE "public"."audit_logs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."audit_logs" TO "service_role";

REVOKE ALL ON TABLE "public"."audit_logs" FROM "anon", "authenticated";
