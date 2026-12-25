CREATE TABLE "public"."review_responses" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "review_id"    uuid                     NOT NULL,
  "response"     text                     NOT NULL,
  "responded_by" uuid,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "review_responses_pkey" PRIMARY KEY (id),
  CONSTRAINT "review_responses_responded_by_fkey" FOREIGN KEY (responded_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "review_responses_review_id_fkey" FOREIGN KEY (review_id) REFERENCES public.product_reviews(id) ON DELETE RESTRICT,
  CONSTRAINT "review_responses_review_id_key" UNIQUE (review_id)
);

ALTER TABLE "public"."review_responses"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."review_responses" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."review_responses" TO "postgres";

REVOKE ALL ON TABLE "public"."review_responses" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."review_responses" TO "service_role";

REVOKE ALL ON TABLE "public"."review_responses" FROM "anon", "authenticated";
