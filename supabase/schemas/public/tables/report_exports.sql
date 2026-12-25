CREATE TABLE "public"."report_exports" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "requested_by" uuid,
  "report_type"  text                     NOT NULL,
  "parameters"   jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "status"       text                     NOT NULL DEFAULT 'queued'::text,
  "storage_path" text,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "completed_at" timestamp with time zone,
  CONSTRAINT "report_exports_pkey" PRIMARY KEY (id),
  CONSTRAINT "report_exports_requested_by_fkey" FOREIGN KEY (requested_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "report_exports_status_check" CHECK ((status = ANY (ARRAY['queued'::text, 'processing'::text, 'completed'::text, 'failed'::text])))
);

ALTER TABLE "public"."report_exports"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."report_exports" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."report_exports" TO "postgres";

REVOKE ALL ON TABLE "public"."report_exports" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."report_exports" TO "service_role";

REVOKE ALL ON TABLE "public"."report_exports" FROM "anon", "authenticated";
