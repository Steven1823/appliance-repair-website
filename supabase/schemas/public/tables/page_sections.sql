CREATE TABLE "public"."page_sections" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "page_id"      uuid                     NOT NULL,
  "section_type" text                     NOT NULL,
  "content"      jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "sort_order"   integer                  NOT NULL DEFAULT 0,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "page_sections_pkey" PRIMARY KEY (id),
  CONSTRAINT "page_sections_page_id_fkey" FOREIGN KEY (page_id) REFERENCES public.pages(id) ON DELETE CASCADE
);

ALTER TABLE "public"."page_sections"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "page_sections_public_read" ON "public"."page_sections"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.pages p
  WHERE ((p.id = page_sections.page_id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."page_sections" FROM "anon";

GRANT SELECT ON TABLE "public"."page_sections" TO "anon";

REVOKE ALL ON TABLE "public"."page_sections" FROM "authenticated";

GRANT SELECT ON TABLE "public"."page_sections" TO "authenticated";

REVOKE ALL ON TABLE "public"."page_sections" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."page_sections" TO "postgres";

REVOKE ALL ON TABLE "public"."page_sections" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."page_sections" TO "service_role";
