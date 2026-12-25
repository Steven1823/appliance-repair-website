CREATE TABLE "public"."brands" (
  "id"     uuid NOT NULL DEFAULT gen_random_uuid(),
  "name"   text NOT NULL,
  "slug"   text NOT NULL,
  "status" text NOT NULL DEFAULT 'active'::text,
  CONSTRAINT "brands_name_key" UNIQUE (name),
  CONSTRAINT "brands_pkey" PRIMARY KEY (id),
  CONSTRAINT "brands_slug_key" UNIQUE (slug),
  CONSTRAINT "brands_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'archived'::text])))
);

ALTER TABLE "public"."brands"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "brands_public_read" ON "public"."brands"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((status = 'active'::text));

REVOKE ALL ON TABLE "public"."brands" FROM "anon";

GRANT SELECT ON TABLE "public"."brands" TO "anon";

REVOKE ALL ON TABLE "public"."brands" FROM "authenticated";

GRANT SELECT ON TABLE "public"."brands" TO "authenticated";

REVOKE ALL ON TABLE "public"."brands" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."brands" TO "postgres";

REVOKE ALL ON TABLE "public"."brands" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."brands" TO "service_role";
