CREATE TABLE "public"."vehicle_makes" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  CONSTRAINT "vehicle_makes_name_key" UNIQUE (name),
  CONSTRAINT "vehicle_makes_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."vehicle_makes"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "anon";

GRANT SELECT ON TABLE "public"."vehicle_makes" TO "anon";

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "authenticated";

GRANT SELECT ON TABLE "public"."vehicle_makes" TO "authenticated";

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."vehicle_makes" TO "postgres";

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."vehicle_makes" TO "service_role";
