CREATE TABLE "public"."blocked_dates" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "service_id" uuid,
  "starts_at"  timestamp with time zone NOT NULL,
  "ends_at"    timestamp with time zone NOT NULL,
  "reason"     text,
  "created_by" uuid,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "blocked_dates_check" CHECK ((starts_at < ends_at)),
  CONSTRAINT "blocked_dates_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "blocked_dates_pkey" PRIMARY KEY (id),
  CONSTRAINT "blocked_dates_service_id_fkey" FOREIGN KEY (service_id) REFERENCES public.services(id) ON DELETE CASCADE
);

ALTER TABLE "public"."blocked_dates"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."blocked_dates" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blocked_dates" TO "postgres";

REVOKE ALL ON TABLE "public"."blocked_dates" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blocked_dates" TO "service_role";

REVOKE ALL ON TABLE "public"."blocked_dates" FROM "anon", "authenticated";
