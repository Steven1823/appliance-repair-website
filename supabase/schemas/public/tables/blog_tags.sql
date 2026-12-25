CREATE TABLE "public"."blog_tags" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text NOT NULL,
  CONSTRAINT "blog_tags_name_key" UNIQUE (name),
  CONSTRAINT "blog_tags_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_tags_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."blog_tags"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_tags_public_read" ON "public"."blog_tags"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.blog_post_tags a
     JOIN public.blog_posts p ON ((p.id = a.post_id)))
  WHERE ((a.tag_id = blog_tags.id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_tags" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_tags" TO "anon";

REVOKE ALL ON TABLE "public"."blog_tags" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_tags" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_tags" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_tags" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_tags" TO "service_role";
