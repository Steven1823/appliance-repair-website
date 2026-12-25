CREATE TABLE "public"."carts" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id"      uuid,
  "guest_token_hash" text,
  "expires_at"       timestamp with time zone,
  "created_at"       timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "carts_check" CHECK (((customer_id IS NOT NULL) OR (guest_token_hash IS NOT NULL))),
  CONSTRAINT "carts_guest_token_hash_key" UNIQUE (guest_token_hash),
  CONSTRAINT "carts_pkey" PRIMARY KEY (id),
  CONSTRAINT "carts_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL
);

ALTER TABLE "public"."carts"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER carts_set_updated_at
  BEFORE UPDATE ON public.carts
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

REVOKE ALL ON TABLE "public"."carts" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."carts" TO "postgres";

REVOKE ALL ON TABLE "public"."carts" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."carts" TO "service_role";

REVOKE ALL ON TABLE "public"."carts" FROM "anon", "authenticated";
