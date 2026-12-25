CREATE TABLE "public"."order_status_history" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_id"   uuid                     NOT NULL,
  "old_status" text,
  "new_status" text                     NOT NULL,
  "changed_by" uuid,
  "note"       text,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "order_status_history_changed_by_fkey" FOREIGN KEY (changed_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "order_status_history_pkey" PRIMARY KEY (id),
  CONSTRAINT "order_status_history_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."order_status_history"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."order_status_history" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."order_status_history" TO "postgres";

REVOKE ALL ON TABLE "public"."order_status_history" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."order_status_history" TO "service_role";

REVOKE ALL ON TABLE "public"."order_status_history" FROM "anon", "authenticated";
