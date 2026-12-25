CREATE TABLE "public"."navigation_menus" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"       text                     NOT NULL,
  "location"   text                     NOT NULL,
  "is_active"  boolean                  NOT NULL DEFAULT true,
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "navigation_menus_name_key" UNIQUE (name),
  CONSTRAINT "navigation_menus_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."navigation_menus"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "navigation_menus_public_read" ON "public"."navigation_menus"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_active);

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "anon";

GRANT SELECT ON TABLE "public"."navigation_menus" TO "anon";

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "authenticated";

GRANT SELECT ON TABLE "public"."navigation_menus" TO "authenticated";

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."navigation_menus" TO "postgres";

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."navigation_menus" TO "service_role";
