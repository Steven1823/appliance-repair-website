CREATE TABLE "public"."inventory_locations" (
  "id"        uuid    NOT NULL DEFAULT gen_random_uuid(),
  "name"      text    NOT NULL,
  "address"   jsonb   NOT NULL DEFAULT '{}'::jsonb,
  "is_active" boolean NOT NULL DEFAULT true,
  CONSTRAINT "inventory_locations_name_key" UNIQUE (name),
  CONSTRAINT "inventory_locations_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."inventory_locations"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."inventory_locations" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."inventory_locations" TO "postgres";

REVOKE ALL ON TABLE "public"."inventory_locations" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."inventory_locations" TO "service_role";

REVOKE ALL ON TABLE "public"."inventory_locations" FROM "anon", "authenticated";
