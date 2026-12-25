CREATE TABLE "public"."product_tags" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text NOT NULL,
  CONSTRAINT "product_tags_name_key" UNIQUE (name),
  CONSTRAINT "product_tags_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_tags_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."product_tags"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "product_tags_public_read" ON "public"."product_tags"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.product_tag_assignments a
     JOIN public.products p ON ((p.id = a.product_id)))
  WHERE ((a.tag_id = product_tags.id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_tags" FROM "anon";

GRANT SELECT ON TABLE "public"."product_tags" TO "anon";

REVOKE ALL ON TABLE "public"."product_tags" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_tags" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_tags" TO "postgres";

REVOKE ALL ON TABLE "public"."product_tags" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_tags" TO "service_role";
