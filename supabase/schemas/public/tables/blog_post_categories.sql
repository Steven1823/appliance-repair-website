CREATE TABLE "public"."blog_post_categories" (
  "post_id"     uuid NOT NULL,
  "category_id" uuid NOT NULL,
  CONSTRAINT "blog_post_categories_category_id_fkey" FOREIGN KEY (category_id) REFERENCES public.blog_categories(id) ON DELETE RESTRICT,
  CONSTRAINT "blog_post_categories_pkey" PRIMARY KEY (post_id, category_id),
  CONSTRAINT "blog_post_categories_post_id_fkey" FOREIGN KEY (post_id) REFERENCES public.blog_posts(id) ON DELETE CASCADE
);

ALTER TABLE "public"."blog_post_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_post_categories_public_read" ON "public"."blog_post_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.blog_posts p
  WHERE ((p.id = blog_post_categories.post_id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_post_categories" TO "anon";

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_post_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_post_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_post_categories" TO "service_role";
