CREATE TABLE "public"."faqs" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "category_id"  uuid,
  "question"     text                     NOT NULL,
  "answer"       text                     NOT NULL,
  "sort_order"   integer                  NOT NULL DEFAULT 0,
  "is_published" boolean                  NOT NULL DEFAULT false,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "faqs_category_id_fkey" FOREIGN KEY (category_id) REFERENCES public.faq_categories(id) ON DELETE SET NULL,
  CONSTRAINT "faqs_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."faqs"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "faqs_public_read" ON "public"."faqs"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_published);

REVOKE ALL ON TABLE "public"."faqs" FROM "anon";

GRANT SELECT ON TABLE "public"."faqs" TO "anon";

REVOKE ALL ON TABLE "public"."faqs" FROM "authenticated";

GRANT SELECT ON TABLE "public"."faqs" TO "authenticated";

REVOKE ALL ON TABLE "public"."faqs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."faqs" TO "postgres";

REVOKE ALL ON TABLE "public"."faqs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."faqs" TO "service_role";
