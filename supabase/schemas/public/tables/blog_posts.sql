CREATE TABLE "public"."blog_posts" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "author_id"       uuid,
  "title"           text                     NOT NULL,
  "slug"            text                     NOT NULL,
  "excerpt"         text,
  "content"         text                     NOT NULL DEFAULT ''::text,
  "featured_image_url" text,
  "featured_image_alt" text,
  "seo_title"       text,
  "seo_description" text,
  "status"          text                     NOT NULL DEFAULT 'draft'::text,
  "scheduled_at"    timestamp with time zone,
  "published_at"    timestamp with time zone,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"      timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "blog_posts_author_id_fkey" FOREIGN KEY (author_id) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "blog_posts_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_posts_slug_key" UNIQUE (slug),
  CONSTRAINT "blog_posts_status_check" CHECK ((status = ANY (ARRAY['draft'::text, 'scheduled'::text, 'published'::text, 'archived'::text])))
);

ALTER TABLE "public"."blog_posts"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX blog_posts_publication_idx ON public.blog_posts USING btree (status, published_at DESC);

CREATE TRIGGER blog_posts_set_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "blog_posts_public_read" ON "public"."blog_posts"
  FOR SELECT
  TO "anon", "authenticated"
  USING (((status = 'published'::text) AND (published_at <= now())));

REVOKE ALL ON TABLE "public"."blog_posts" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_posts" TO "anon";

REVOKE ALL ON TABLE "public"."blog_posts" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_posts" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_posts" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_posts" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_posts" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_posts" TO "service_role";
