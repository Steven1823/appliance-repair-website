CREATE TABLE "public"."vehicle_years" (
  "id"       uuid     NOT NULL DEFAULT gen_random_uuid(),
  "model_id" uuid     NOT NULL,
  "year"     smallint NOT NULL,
  CONSTRAINT "vehicle_years_model_id_fkey" FOREIGN KEY (model_id) REFERENCES public.vehicle_models(id) ON DELETE CASCADE,
  CONSTRAINT "vehicle_years_model_id_year_key" UNIQUE (model_id, year),
  CONSTRAINT "vehicle_years_pkey" PRIMARY KEY (id),
  CONSTRAINT "vehicle_years_year_check" CHECK (((year >= 1900) AND (year <= 2200)))
);

ALTER TABLE "public"."vehicle_years"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "anon";

GRANT SELECT ON TABLE "public"."vehicle_years" TO "anon";

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "authenticated";

GRANT SELECT ON TABLE "public"."vehicle_years" TO "authenticated";

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."vehicle_years" TO "postgres";

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."vehicle_years" TO "service_role";
