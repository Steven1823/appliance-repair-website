CREATE TABLE "public"."product_tag_assignments" (
  "product_id" uuid NOT NULL,
  "tag_id"     uuid NOT NULL,
  CONSTRAINT "product_tag_assignments_pkey" PRIMARY KEY (product_id, tag_id),
  CONSTRAINT "product_tag_assignments_tag_id_fkey" FOREIGN KEY (tag_id) REFERENCES public.product_tags(id) ON DELETE RESTRICT,
  CONSTRAINT "product_tag_assignments_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

ALTER TABLE "public"."product_tag_assignments"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "product_tag_assignments_public_read" ON "public"."product_tag_assignments"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_tag_assignments.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_tag_assignments" FROM "anon";

GRANT SELECT ON TABLE "public"."product_tag_assignments" TO "anon";

REVOKE ALL ON TABLE "public"."product_tag_assignments" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_tag_assignments" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_tag_assignments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_tag_assignments" TO "postgres";

REVOKE ALL ON TABLE "public"."product_tag_assignments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_tag_assignments" TO "service_role";
