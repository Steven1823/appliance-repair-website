CREATE TABLE "public"."promotions" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"        text                     NOT NULL,
  "description" text,
  "starts_at"   timestamp with time zone,
  "ends_at"     timestamp with time zone,
  "is_active"   boolean                  NOT NULL DEFAULT true,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "promotions_check" CHECK (((ends_at IS NULL) OR (starts_at IS NULL) OR (ends_at > starts_at))),
  CONSTRAINT "promotions_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."promotions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."promotions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."promotions" TO "postgres";

REVOKE ALL ON TABLE "public"."promotions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."promotions" TO "service_role";

REVOKE ALL ON TABLE "public"."promotions" FROM "anon", "authenticated";
