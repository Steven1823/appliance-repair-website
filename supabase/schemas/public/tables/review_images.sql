CREATE TABLE "public"."review_images" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "review_id"    uuid                     NOT NULL,
  "storage_path" text                     NOT NULL,
  "alt_text"     text,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "review_images_pkey" PRIMARY KEY (id),
  CONSTRAINT "review_images_review_id_fkey" FOREIGN KEY (review_id) REFERENCES public.product_reviews(id) ON DELETE CASCADE
);

ALTER TABLE "public"."review_images"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."review_images" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."review_images" TO "postgres";

REVOKE ALL ON TABLE "public"."review_images" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."review_images" TO "service_role";

REVOKE ALL ON TABLE "public"."review_images" FROM "anon", "authenticated";
