CREATE TABLE "public"."products" (
  "id"                       uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"                     text                     NOT NULL,
  "sku"                      text                     NOT NULL,
  "slug"                     text                     NOT NULL,
  "description"              text,
  "short_description"        text,
  "price"                    numeric(12,2)            NOT NULL,
  "discount_price"           numeric(12,2),
  "cost_price"               numeric(12,2),
  "stock_quantity"           integer                  NOT NULL DEFAULT 0,
  "low_stock_threshold"      integer                  NOT NULL DEFAULT 0,
  "brand_id"                 uuid,
  "manufacturer_part_number" text,
  "condition"                text                     NOT NULL DEFAULT 'new'::text,
  "specifications"           jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "status"                   text                     NOT NULL DEFAULT 'draft'::text,
  "is_featured"              boolean                  NOT NULL DEFAULT false,
  "seo_title"                text,
  "seo_description"          text,
  "search_document"          tsvector                 GENERATED ALWAYS AS
    (to_tsvector('simple'::regconfig, ((((COALESCE(name, ''::text) || ' '::text) || COALESCE(short_description, ''::text)) || ' '::text) || COALESCE(description, ''::text))))
    STORED,
  "created_at"               timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"               timestamp with time zone NOT NULL DEFAULT now(),
  "archived_at"              timestamp with time zone,
  CONSTRAINT "products_brand_id_fkey" FOREIGN KEY (brand_id) REFERENCES public.brands(id) ON DELETE SET NULL,
  CONSTRAINT "products_check" CHECK (((discount_price >= (0)::numeric) AND (discount_price <= price))),
  CONSTRAINT "products_condition_check" CHECK ((condition = ANY (ARRAY['new'::text, 'used'::text, 'refurbished'::text]))),
  CONSTRAINT "products_cost_price_check" CHECK ((cost_price >= (0)::numeric)),
  CONSTRAINT "products_low_stock_threshold_check" CHECK ((low_stock_threshold >= 0)),
  CONSTRAINT "products_pkey" PRIMARY KEY (id),
  CONSTRAINT "products_price_check" CHECK ((price >= (0)::numeric)),
  CONSTRAINT "products_sku_key" UNIQUE (sku),
  CONSTRAINT "products_slug_key" UNIQUE (slug),
  CONSTRAINT "products_status_check" CHECK ((status = ANY (ARRAY['draft'::text, 'active'::text, 'archived'::text, 'out_of_stock'::text]))),
  CONSTRAINT "products_stock_quantity_check" CHECK ((stock_quantity >= 0))
);

ALTER TABLE "public"."products"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX products_search_idx ON public.products USING gin (search_document);

CREATE INDEX products_status_created_idx ON public.products USING btree (status, created_at DESC);

CREATE TRIGGER products_set_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "products_public_read" ON "public"."products"
  FOR SELECT
  TO "anon", "authenticated"
  USING (((status = 'active'::text) AND (archived_at IS NULL)));

REVOKE ALL ON TABLE "public"."products" FROM "anon";

GRANT SELECT ON TABLE "public"."products" TO "anon";

REVOKE ALL ON TABLE "public"."products" FROM "authenticated";

GRANT SELECT ON TABLE "public"."products" TO "authenticated";

REVOKE ALL ON TABLE "public"."products" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."products" TO "postgres";

REVOKE ALL ON TABLE "public"."products" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."products" TO "service_role";
