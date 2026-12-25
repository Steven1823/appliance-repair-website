CREATE TABLE "public"."coupons" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "code"             text                     NOT NULL,
  "discount_type"    text                     NOT NULL,
  "discount_value"   numeric(12,2)            NOT NULL,
  "minimum_purchase" numeric(12,2)            NOT NULL DEFAULT 0,
  "usage_limit"      integer,
  "starts_at"        timestamp with time zone,
  "expires_at"       timestamp with time zone,
  "is_active"        boolean                  NOT NULL DEFAULT true,
  CONSTRAINT "coupons_check" CHECK (((expires_at IS NULL) OR (starts_at IS NULL) OR (expires_at > starts_at))),
  CONSTRAINT "coupons_code_key" UNIQUE (code),
  CONSTRAINT "coupons_discount_type_check" CHECK ((discount_type = ANY (ARRAY['percentage'::text, 'fixed'::text]))),
  CONSTRAINT "coupons_discount_value_check" CHECK ((discount_value > (0)::numeric)),
  CONSTRAINT "coupons_minimum_purchase_check" CHECK ((minimum_purchase >= (0)::numeric)),
  CONSTRAINT "coupons_pkey" PRIMARY KEY (id),
  CONSTRAINT "coupons_usage_limit_check" CHECK (((usage_limit IS NULL) OR (usage_limit > 0)))
);

ALTER TABLE "public"."coupons"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."coupons" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."coupons" TO "postgres";

REVOKE ALL ON TABLE "public"."coupons" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."coupons" TO "service_role";

REVOKE ALL ON TABLE "public"."coupons" FROM "anon", "authenticated";
