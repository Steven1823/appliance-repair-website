CREATE TABLE "public"."coupon_usages" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "coupon_id"       uuid                     NOT NULL,
  "order_id"        uuid                     NOT NULL,
  "customer_id"     uuid,
  "discount_amount" numeric(12,2)            NOT NULL,
  "used_at"         timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "coupon_usages_coupon_id_order_id_key" UNIQUE (coupon_id, order_id),
  CONSTRAINT "coupon_usages_discount_amount_check" CHECK ((discount_amount >= (0)::numeric)),
  CONSTRAINT "coupon_usages_pkey" PRIMARY KEY (id),
  CONSTRAINT "coupon_usages_coupon_id_fkey" FOREIGN KEY (coupon_id) REFERENCES public.coupons(id) ON DELETE RESTRICT,
  CONSTRAINT "coupon_usages_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "coupon_usages_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."coupon_usages"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."coupon_usages" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."coupon_usages" TO "postgres";

REVOKE ALL ON TABLE "public"."coupon_usages" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."coupon_usages" TO "service_role";

REVOKE ALL ON TABLE "public"."coupon_usages" FROM "anon", "authenticated";
