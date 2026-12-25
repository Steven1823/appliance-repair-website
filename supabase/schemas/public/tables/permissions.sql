CREATE TABLE "public"."permissions" (
  "id"          uuid NOT NULL DEFAULT gen_random_uuid(),
  "code"        text NOT NULL,
  "description" text,
  CONSTRAINT "permissions_code_key" UNIQUE (code),
  CONSTRAINT "permissions_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."permissions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."permissions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."permissions" TO "postgres";

REVOKE ALL ON TABLE "public"."permissions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."permissions" TO "service_role";

REVOKE ALL ON TABLE "public"."permissions" FROM "anon", "authenticated";
