CREATE TABLE "public"."pages" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "title"           text                     NOT NULL,
  "slug"            text                     NOT NULL,
  "status"          text                     NOT NULL DEFAULT 'draft'::text,
  "seo_title"       text,
  "seo_description" text,
  "published_at"    timestamp with time zone,
  "created_by"      uuid,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"      timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "pages_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "pages_pkey" PRIMARY KEY (id),
  CONSTRAINT "pages_slug_key" UNIQUE (slug),
  CONSTRAINT "pages_status_check" CHECK ((status = ANY (ARRAY['draft'::text, 'published'::text, 'archived'::text])))
);

ALTER TABLE "public"."pages"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "pages_public_read" ON "public"."pages"
  FOR SELECT
  TO "anon", "authenticated"
  USING (((status = 'published'::text) AND (published_at <= now())));

REVOKE ALL ON TABLE "public"."pages" FROM "anon";

GRANT SELECT ON TABLE "public"."pages" TO "anon";

REVOKE ALL ON TABLE "public"."pages" FROM "authenticated";

GRANT SELECT ON TABLE "public"."pages" TO "authenticated";

REVOKE ALL ON TABLE "public"."pages" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."pages" TO "postgres";

REVOKE ALL ON TABLE "public"."pages" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."pages" TO "service_role";
