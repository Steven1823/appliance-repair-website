CREATE TABLE "public"."user_roles" (
  "user_id"     uuid                     NOT NULL,
  "role_id"     uuid                     NOT NULL,
  "assigned_by" uuid,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "user_roles_assigned_by_fkey" FOREIGN KEY (assigned_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "user_roles_pkey" PRIMARY KEY (user_id, role_id),
  CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY (role_id) REFERENCES public.roles(id) ON DELETE RESTRICT,
  CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.app_users(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."user_roles"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."user_roles" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."user_roles" TO "postgres";

REVOKE ALL ON TABLE "public"."user_roles" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."user_roles" TO "service_role";

REVOKE ALL ON TABLE "public"."user_roles" FROM "anon", "authenticated";
