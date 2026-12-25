CREATE TABLE "public"."blog_post_tags" (
  "post_id" uuid NOT NULL,
  "tag_id"  uuid NOT NULL,
  CONSTRAINT "blog_post_tags_pkey" PRIMARY KEY (post_id, tag_id),
  CONSTRAINT "blog_post_tags_post_id_fkey" FOREIGN KEY (post_id) REFERENCES public.blog_posts(id) ON DELETE CASCADE,
  CONSTRAINT "blog_post_tags_tag_id_fkey" FOREIGN KEY (tag_id) REFERENCES public.blog_tags(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."blog_post_tags"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_post_tags_public_read" ON "public"."blog_post_tags"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.blog_posts p
  WHERE ((p.id = blog_post_tags.post_id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_post_tags" TO "anon";

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_post_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_post_tags" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_post_tags" TO "service_role";
