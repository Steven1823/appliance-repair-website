CREATE TABLE "public"."navigation_items" (
  "id"         uuid    NOT NULL DEFAULT gen_random_uuid(),
  "menu_id"    uuid    NOT NULL,
  "parent_id"  uuid,
  "label"      text    NOT NULL,
  "href"       text    NOT NULL,
  "sort_order" integer NOT NULL DEFAULT 0,
  "is_active"  boolean NOT NULL DEFAULT true,
  CONSTRAINT "navigation_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "navigation_items_parent_id_fkey" FOREIGN KEY (parent_id) REFERENCES public.navigation_items(id) ON DELETE RESTRICT,
  CONSTRAINT "navigation_items_menu_id_fkey" FOREIGN KEY (menu_id) REFERENCES public.navigation_menus(id) ON DELETE CASCADE
);

ALTER TABLE "public"."navigation_items"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "navigation_items_public_read" ON "public"."navigation_items"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((is_active AND (EXISTS ( SELECT 1
   FROM public.navigation_menus m
  WHERE ((m.id = navigation_items.menu_id) AND m.is_active)))));

REVOKE ALL ON TABLE "public"."navigation_items" FROM "anon";

GRANT SELECT ON TABLE "public"."navigation_items" TO "anon";

REVOKE ALL ON TABLE "public"."navigation_items" FROM "authenticated";

GRANT SELECT ON TABLE "public"."navigation_items" TO "authenticated";

REVOKE ALL ON TABLE "public"."navigation_items" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."navigation_items" TO "postgres";

REVOKE ALL ON TABLE "public"."navigation_items" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."navigation_items" TO "service_role";
