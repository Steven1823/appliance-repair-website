CREATE TABLE "public"."vehicle_models" (
  "id"      uuid NOT NULL DEFAULT gen_random_uuid(),
  "make_id" uuid NOT NULL,
  "name"    text NOT NULL,
  CONSTRAINT "vehicle_models_make_id_fkey" FOREIGN KEY (make_id) REFERENCES public.vehicle_makes(id) ON DELETE RESTRICT,
  CONSTRAINT "vehicle_models_make_id_name_key" UNIQUE (make_id, name),
  CONSTRAINT "vehicle_models_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."vehicle_models"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "anon";

GRANT SELECT ON TABLE "public"."vehicle_models" TO "anon";

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "authenticated";

GRANT SELECT ON TABLE "public"."vehicle_models" TO "authenticated";

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."vehicle_models" TO "postgres";

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."vehicle_models" TO "service_role";
