CREATE TABLE "public"."blog_categories" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text NOT NULL,
  CONSTRAINT "blog_categories_name_key" UNIQUE (name),
  CONSTRAINT "blog_categories_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_categories_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."blog_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_categories_public_read" ON "public"."blog_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.blog_post_categories pc
     JOIN public.blog_posts p ON ((p.id = pc.post_id)))
  WHERE ((pc.category_id = blog_categories.id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_categories" TO "anon";

REVOKE ALL ON TABLE "public"."blog_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_categories" TO "service_role";
