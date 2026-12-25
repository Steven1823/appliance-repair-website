CREATE TABLE "public"."business_hours" (
  "id"        uuid                   NOT NULL DEFAULT gen_random_uuid(),
  "weekday"   smallint               NOT NULL,
  "opens_at"  time without time zone NOT NULL,
  "closes_at" time without time zone NOT NULL,
  "timezone"  text                   NOT NULL DEFAULT 'Africa/Nairobi'::text,
  "is_closed" boolean                NOT NULL DEFAULT false,
  CONSTRAINT "business_hours_check" CHECK ((is_closed OR (opens_at < closes_at))),
  CONSTRAINT "business_hours_pkey" PRIMARY KEY (id),
  CONSTRAINT "business_hours_weekday_check" CHECK (((weekday >= 0) AND (weekday <= 6))),
  CONSTRAINT "business_hours_weekday_key" UNIQUE (weekday)
);

ALTER TABLE "public"."business_hours"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "business_hours_public_read" ON "public"."business_hours"
  FOR SELECT
  TO "anon", "authenticated"
  USING (true);

REVOKE ALL ON TABLE "public"."business_hours" FROM "anon";

GRANT SELECT ON TABLE "public"."business_hours" TO "anon";

REVOKE ALL ON TABLE "public"."business_hours" FROM "authenticated";

GRANT SELECT ON TABLE "public"."business_hours" TO "authenticated";

REVOKE ALL ON TABLE "public"."business_hours" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."business_hours" TO "postgres";

REVOKE ALL ON TABLE "public"."business_hours" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."business_hours" TO "service_role";
