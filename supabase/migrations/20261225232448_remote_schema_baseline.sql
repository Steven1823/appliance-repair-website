-- Baseline captured from the verified remote schema export; do not execute against the existing database.

-- Source: public/schema.sql
COMMENT ON SCHEMA "public" IS 'standard public schema';

REVOKE ALL ON SCHEMA "public" FROM PUBLIC;

GRANT USAGE ON SCHEMA "public" TO PUBLIC;

REVOKE ALL ON SCHEMA "public" FROM "anon";

GRANT USAGE ON SCHEMA "public" TO "anon";

REVOKE ALL ON SCHEMA "public" FROM "authenticated";

GRANT USAGE ON SCHEMA "public" TO "authenticated";

REVOKE ALL ON SCHEMA "public" FROM "pg_database_owner";

GRANT CREATE, USAGE ON SCHEMA "public" TO "pg_database_owner";

REVOKE ALL ON SCHEMA "public" FROM "postgres";

GRANT USAGE ON SCHEMA "public" TO "postgres";

REVOKE ALL ON SCHEMA "public" FROM "service_role";

GRANT USAGE ON SCHEMA "public" TO "service_role";


-- Source: public/adp_wipes.sql
-- Clears assumed destination defaults before creating objects.
-- Safe to load on a project that does not have those defaults.

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON SEQUENCES FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON TABLES FROM "authenticated";


-- Source: _cluster/extensions/btree_gist.sql
CREATE EXTENSION "btree_gist" SCHEMA "extensions";

COMMENT ON EXTENSION "btree_gist" IS 'support for indexing common datatypes in GiST';


-- Source: _cluster/extensions/pgcrypto.sql
CREATE EXTENSION "pgcrypto" SCHEMA "extensions";

COMMENT ON EXTENSION "pgcrypto" IS 'cryptographic functions';


-- Source: _cluster/extensions/uuid-ossp.sql
CREATE EXTENSION "uuid-ossp" SCHEMA "extensions";

COMMENT ON EXTENSION "uuid-ossp" IS 'generate universally unique identifiers (UUIDs)';


-- Source: public/tables/announcement_banners.sql
CREATE TABLE "public"."announcement_banners" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "title"      text                     NOT NULL,
  "message"    text                     NOT NULL,
  "href"       text,
  "starts_at"  timestamp with time zone,
  "ends_at"    timestamp with time zone,
  "is_active"  boolean                  NOT NULL DEFAULT true,
  "sort_order" integer                  NOT NULL DEFAULT 0,
  CONSTRAINT "announcement_banners_check" CHECK (((ends_at IS NULL) OR (starts_at IS NULL) OR (ends_at > starts_at))),
  CONSTRAINT "announcement_banners_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."announcement_banners"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "announcement_banners_public_read" ON "public"."announcement_banners"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((is_active AND ((starts_at IS NULL) OR (starts_at <= now())) AND ((ends_at IS NULL) OR (ends_at > now()))));

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "anon";

GRANT SELECT ON TABLE "public"."announcement_banners" TO "anon";

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "authenticated";

GRANT SELECT ON TABLE "public"."announcement_banners" TO "authenticated";

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."announcement_banners" TO "postgres";

REVOKE ALL ON TABLE "public"."announcement_banners" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."announcement_banners" TO "service_role";


-- Source: public/tables/app_users.sql
CREATE TABLE "public"."app_users" (
  "id"           uuid                     NOT NULL,
  "display_name" text                     NOT NULL,
  "status"       text                     NOT NULL DEFAULT 'active'::text,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "archived_at"  timestamp with time zone,
  CONSTRAINT "app_users_id_fkey" FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE RESTRICT,
  CONSTRAINT "app_users_pkey" PRIMARY KEY (id),
  CONSTRAINT "app_users_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'suspended'::text, 'disabled'::text])))
);

ALTER TABLE "public"."app_users"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER app_users_set_updated_at
  BEFORE UPDATE ON public.app_users
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

REVOKE ALL ON TABLE "public"."app_users" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."app_users" TO "postgres";

REVOKE ALL ON TABLE "public"."app_users" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."app_users" TO "service_role";

REVOKE ALL ON TABLE "public"."app_users" FROM "anon", "authenticated";


-- Source: public/tables/appointment_notes.sql
CREATE TABLE "public"."appointment_notes" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "appointment_id" uuid                     NOT NULL,
  "note"           text                     NOT NULL,
  "is_private"     boolean                  NOT NULL DEFAULT true,
  "created_by"     uuid,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "appointment_notes_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "appointment_notes_pkey" PRIMARY KEY (id),
  CONSTRAINT "appointment_notes_appointment_id_fkey" FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."appointment_notes"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."appointment_notes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."appointment_notes" TO "postgres";

REVOKE ALL ON TABLE "public"."appointment_notes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."appointment_notes" TO "service_role";

REVOKE ALL ON TABLE "public"."appointment_notes" FROM "anon", "authenticated";


-- Source: public/tables/appointment_status_history.sql
CREATE TABLE "public"."appointment_status_history" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "appointment_id" uuid                     NOT NULL,
  "old_status"     text,
  "new_status"     text                     NOT NULL,
  "changed_by"     uuid,
  "reason"         text,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "appointment_status_history_changed_by_fkey" FOREIGN KEY (changed_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "appointment_status_history_pkey" PRIMARY KEY (id),
  CONSTRAINT "appointment_status_history_appointment_id_fkey" FOREIGN KEY (appointment_id) REFERENCES public.appointments(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."appointment_status_history"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."appointment_status_history" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."appointment_status_history" TO "postgres";

REVOKE ALL ON TABLE "public"."appointment_status_history" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."appointment_status_history" TO "service_role";

REVOKE ALL ON TABLE "public"."appointment_status_history" FROM "anon", "authenticated";


-- Source: public/tables/appointments.sql
CREATE TABLE "public"."appointments" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "service_id"  uuid                     NOT NULL,
  "customer_id" uuid,
  "guest_name"  text,
  "guest_email" text,
  "guest_phone" text,
  "starts_at"   timestamp with time zone NOT NULL,
  "ends_at"     timestamp with time zone NOT NULL,
  "status"      text                     NOT NULL DEFAULT 'pending'::text,
  "timezone"    text                     NOT NULL DEFAULT 'Africa/Nairobi'::text,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "appointments_check1" CHECK (((customer_id IS NOT NULL) OR (guest_email IS NOT NULL) OR (guest_phone IS NOT NULL))),
  CONSTRAINT "appointments_check" CHECK ((starts_at < ends_at)),
  CONSTRAINT "appointments_pkey" PRIMARY KEY (id),
  CONSTRAINT "appointments_service_id_tstzrange_excl" EXCLUDE USING gist (service_id WITH =, tstzrange(starts_at, ends_at, '[)'::text) WITH &&)
    WHERE ((status = ANY (ARRAY['pending'::text, 'confirmed'::text]))),
  CONSTRAINT "appointments_status_check" CHECK ((status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'completed'::text, 'cancelled'::text, 'no_show'::text]))),
  CONSTRAINT "appointments_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "appointments_service_id_fkey" FOREIGN KEY (service_id) REFERENCES public.services(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."appointments"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX appointments_start_status_idx ON public.appointments USING btree (starts_at, status);

CREATE TRIGGER appointments_set_updated_at
  BEFORE UPDATE ON public.appointments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "appointments_read_self" ON "public"."appointments"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.customers c
  WHERE ((c.id = appointments.customer_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."appointments" FROM "authenticated";

GRANT SELECT ON TABLE "public"."appointments" TO "authenticated";

REVOKE ALL ON TABLE "public"."appointments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."appointments" TO "postgres";

REVOKE ALL ON TABLE "public"."appointments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."appointments" TO "service_role";

REVOKE ALL ON TABLE "public"."appointments" FROM "anon";


-- Source: public/tables/audit_logs.sql
CREATE TABLE "public"."audit_logs" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "actor_id"         uuid,
  "action"           text                     NOT NULL,
  "entity_type"      text                     NOT NULL,
  "entity_id"        text,
  "previous_values"  jsonb,
  "new_values"       jsonb,
  "request_metadata" jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "created_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "audit_logs_actor_id_fkey" FOREIGN KEY (actor_id) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "audit_logs_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."audit_logs"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX audit_logs_entity_idx ON public.audit_logs USING btree (entity_type, entity_id, created_at DESC);

REVOKE ALL ON TABLE "public"."audit_logs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."audit_logs" TO "postgres";

REVOKE ALL ON TABLE "public"."audit_logs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."audit_logs" TO "service_role";

REVOKE ALL ON TABLE "public"."audit_logs" FROM "anon", "authenticated";


-- Source: public/tables/blocked_dates.sql
CREATE TABLE "public"."blocked_dates" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "service_id" uuid,
  "starts_at"  timestamp with time zone NOT NULL,
  "ends_at"    timestamp with time zone NOT NULL,
  "reason"     text,
  "created_by" uuid,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "blocked_dates_check" CHECK ((starts_at < ends_at)),
  CONSTRAINT "blocked_dates_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "blocked_dates_pkey" PRIMARY KEY (id),
  CONSTRAINT "blocked_dates_service_id_fkey" FOREIGN KEY (service_id) REFERENCES public.services(id) ON DELETE CASCADE
);

ALTER TABLE "public"."blocked_dates"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."blocked_dates" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blocked_dates" TO "postgres";

REVOKE ALL ON TABLE "public"."blocked_dates" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blocked_dates" TO "service_role";

REVOKE ALL ON TABLE "public"."blocked_dates" FROM "anon", "authenticated";


-- Source: public/tables/blog_categories.sql
CREATE TABLE "public"."blog_categories" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text NOT NULL,
  CONSTRAINT "blog_categories_name_key" UNIQUE (name),
  CONSTRAINT "blog_categories_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_categories_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."blog_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_categories_public_read" ON "public"."blog_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.blog_post_categories pc
     JOIN public.blog_posts p ON ((p.id = pc.post_id)))
  WHERE ((pc.category_id = blog_categories.id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_categories" TO "anon";

REVOKE ALL ON TABLE "public"."blog_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_categories" TO "service_role";


-- Source: public/tables/blog_post_categories.sql
CREATE TABLE "public"."blog_post_categories" (
  "post_id"     uuid NOT NULL,
  "category_id" uuid NOT NULL,
  CONSTRAINT "blog_post_categories_category_id_fkey" FOREIGN KEY (category_id) REFERENCES public.blog_categories(id) ON DELETE RESTRICT,
  CONSTRAINT "blog_post_categories_pkey" PRIMARY KEY (post_id, category_id),
  CONSTRAINT "blog_post_categories_post_id_fkey" FOREIGN KEY (post_id) REFERENCES public.blog_posts(id) ON DELETE CASCADE
);

ALTER TABLE "public"."blog_post_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_post_categories_public_read" ON "public"."blog_post_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.blog_posts p
  WHERE ((p.id = blog_post_categories.post_id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_post_categories" TO "anon";

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_post_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_post_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_post_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_post_categories" TO "service_role";


-- Source: public/tables/blog_post_tags.sql
CREATE TABLE "public"."blog_post_tags" (
  "post_id" uuid NOT NULL,
  "tag_id"  uuid NOT NULL,
  CONSTRAINT "blog_post_tags_pkey" PRIMARY KEY (post_id, tag_id),
  CONSTRAINT "blog_post_tags_post_id_fkey" FOREIGN KEY (post_id) REFERENCES public.blog_posts(id) ON DELETE CASCADE,
  CONSTRAINT "blog_post_tags_tag_id_fkey" FOREIGN KEY (tag_id) REFERENCES public.blog_tags(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."blog_post_tags"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_post_tags_public_read" ON "public"."blog_post_tags"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.blog_posts p
  WHERE ((p.id = blog_post_tags.post_id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_post_tags" TO "anon";

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_post_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_post_tags" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_post_tags" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_post_tags" TO "service_role";


-- Source: public/tables/blog_posts.sql
CREATE TABLE "public"."blog_posts" (
  "id"              uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "author_id"       uuid,
  "title"           text                     NOT NULL,
  "slug"            text                     NOT NULL,
  "excerpt"         text,
  "content"         text                     NOT NULL DEFAULT ''::text,
  "seo_title"       text,
  "seo_description" text,
  "status"          text                     NOT NULL DEFAULT 'draft'::text,
  "scheduled_at"    timestamp with time zone,
  "published_at"    timestamp with time zone,
  "created_at"      timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"      timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "blog_posts_author_id_fkey" FOREIGN KEY (author_id) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "blog_posts_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_posts_slug_key" UNIQUE (slug),
  CONSTRAINT "blog_posts_status_check" CHECK ((status = ANY (ARRAY['draft'::text, 'scheduled'::text, 'published'::text, 'archived'::text])))
);

ALTER TABLE "public"."blog_posts"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX blog_posts_publication_idx ON public.blog_posts USING btree (status, published_at DESC);

CREATE TRIGGER blog_posts_set_updated_at
  BEFORE UPDATE ON public.blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "blog_posts_public_read" ON "public"."blog_posts"
  FOR SELECT
  TO "anon", "authenticated"
  USING (((status = 'published'::text) AND (published_at <= now())));

REVOKE ALL ON TABLE "public"."blog_posts" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_posts" TO "anon";

REVOKE ALL ON TABLE "public"."blog_posts" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_posts" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_posts" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_posts" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_posts" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_posts" TO "service_role";


-- Source: public/tables/blog_tags.sql
CREATE TABLE "public"."blog_tags" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text NOT NULL,
  CONSTRAINT "blog_tags_name_key" UNIQUE (name),
  CONSTRAINT "blog_tags_pkey" PRIMARY KEY (id),
  CONSTRAINT "blog_tags_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."blog_tags"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "blog_tags_public_read" ON "public"."blog_tags"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.blog_post_tags a
     JOIN public.blog_posts p ON ((p.id = a.post_id)))
  WHERE ((a.tag_id = blog_tags.id) AND (p.status = 'published'::text) AND (p.published_at <= now())))));

REVOKE ALL ON TABLE "public"."blog_tags" FROM "anon";

GRANT SELECT ON TABLE "public"."blog_tags" TO "anon";

REVOKE ALL ON TABLE "public"."blog_tags" FROM "authenticated";

GRANT SELECT ON TABLE "public"."blog_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."blog_tags" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."blog_tags" TO "postgres";

REVOKE ALL ON TABLE "public"."blog_tags" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."blog_tags" TO "service_role";


-- Source: public/tables/brands.sql
CREATE TABLE "public"."brands" (
  "id"     uuid NOT NULL DEFAULT gen_random_uuid(),
  "name"   text NOT NULL,
  "slug"   text NOT NULL,
  "status" text NOT NULL DEFAULT 'active'::text,
  CONSTRAINT "brands_name_key" UNIQUE (name),
  CONSTRAINT "brands_pkey" PRIMARY KEY (id),
  CONSTRAINT "brands_slug_key" UNIQUE (slug),
  CONSTRAINT "brands_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'archived'::text])))
);

ALTER TABLE "public"."brands"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "brands_public_read" ON "public"."brands"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((status = 'active'::text));

REVOKE ALL ON TABLE "public"."brands" FROM "anon";

GRANT SELECT ON TABLE "public"."brands" TO "anon";

REVOKE ALL ON TABLE "public"."brands" FROM "authenticated";

GRANT SELECT ON TABLE "public"."brands" TO "authenticated";

REVOKE ALL ON TABLE "public"."brands" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."brands" TO "postgres";

REVOKE ALL ON TABLE "public"."brands" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."brands" TO "service_role";


-- Source: public/tables/business_hours.sql
CREATE TABLE "public"."business_hours" (
  "id"        uuid                   NOT NULL DEFAULT gen_random_uuid(),
  "weekday"   smallint               NOT NULL,
  "opens_at"  time without time zone NOT NULL,
  "closes_at" time without time zone NOT NULL,
  "timezone"  text                   NOT NULL DEFAULT 'Africa/Nairobi'::text,
  "is_closed" boolean                NOT NULL DEFAULT false,
  CONSTRAINT "business_hours_check" CHECK ((is_closed OR (opens_at < closes_at))),
  CONSTRAINT "business_hours_pkey" PRIMARY KEY (id),
  CONSTRAINT "business_hours_weekday_check" CHECK (((weekday >= 0) AND (weekday <= 6))),
  CONSTRAINT "business_hours_weekday_key" UNIQUE (weekday)
);

ALTER TABLE "public"."business_hours"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "business_hours_public_read" ON "public"."business_hours"
  FOR SELECT
  TO "anon", "authenticated"
  USING (true);

REVOKE ALL ON TABLE "public"."business_hours" FROM "anon";

GRANT SELECT ON TABLE "public"."business_hours" TO "anon";

REVOKE ALL ON TABLE "public"."business_hours" FROM "authenticated";

GRANT SELECT ON TABLE "public"."business_hours" TO "authenticated";

REVOKE ALL ON TABLE "public"."business_hours" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."business_hours" TO "postgres";

REVOKE ALL ON TABLE "public"."business_hours" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."business_hours" TO "service_role";


-- Source: public/tables/cart_items.sql
CREATE TABLE "public"."cart_items" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "cart_id"    uuid                     NOT NULL,
  "product_id" uuid                     NOT NULL,
  "variant_id" uuid,
  "quantity"   integer                  NOT NULL,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "cart_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "cart_items_quantity_check" CHECK ((quantity > 0)),
  CONSTRAINT "cart_items_cart_id_fkey" FOREIGN KEY (cart_id) REFERENCES public.carts(id) ON DELETE CASCADE,
  CONSTRAINT "cart_items_variant_id_fkey" FOREIGN KEY (variant_id) REFERENCES public.product_variants(id) ON DELETE RESTRICT,
  CONSTRAINT "cart_items_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."cart_items"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER cart_items_set_updated_at
  BEFORE UPDATE ON public.cart_items
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

REVOKE ALL ON TABLE "public"."cart_items" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."cart_items" TO "postgres";

REVOKE ALL ON TABLE "public"."cart_items" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."cart_items" TO "service_role";

REVOKE ALL ON TABLE "public"."cart_items" FROM "anon", "authenticated";


-- Source: public/tables/carts.sql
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


-- Source: public/tables/categories.sql
CREATE TABLE "public"."categories" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "parent_id"   uuid,
  "name"        text                     NOT NULL,
  "slug"        text                     NOT NULL,
  "description" text,
  "status"      text                     NOT NULL DEFAULT 'active'::text,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "categories_pkey" PRIMARY KEY (id),
  CONSTRAINT "categories_parent_id_fkey" FOREIGN KEY (parent_id) REFERENCES public.categories(id) ON DELETE RESTRICT,
  CONSTRAINT "categories_slug_key" UNIQUE (slug),
  CONSTRAINT "categories_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'archived'::text])))
);

ALTER TABLE "public"."categories"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER categories_set_updated_at
  BEFORE UPDATE ON public.categories
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "categories_public_read" ON "public"."categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((status = 'active'::text));

REVOKE ALL ON TABLE "public"."categories" FROM "anon";

GRANT SELECT ON TABLE "public"."categories" TO "anon";

REVOKE ALL ON TABLE "public"."categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."categories" TO "postgres";

REVOKE ALL ON TABLE "public"."categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."categories" TO "service_role";


-- Source: public/tables/contact_information.sql
CREATE TABLE "public"."contact_information" (
  "id"            uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "label"         text                     NOT NULL,
  "email"         text,
  "phone"         text,
  "address"       jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "opening_hours" jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "is_public"     boolean                  NOT NULL DEFAULT true,
  "updated_at"    timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "contact_information_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."contact_information"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "contact_information_public_read" ON "public"."contact_information"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_public);

REVOKE ALL ON TABLE "public"."contact_information" FROM "anon";

GRANT SELECT ON TABLE "public"."contact_information" TO "anon";

REVOKE ALL ON TABLE "public"."contact_information" FROM "authenticated";

GRANT SELECT ON TABLE "public"."contact_information" TO "authenticated";

REVOKE ALL ON TABLE "public"."contact_information" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."contact_information" TO "postgres";

REVOKE ALL ON TABLE "public"."contact_information" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."contact_information" TO "service_role";


-- Source: public/tables/coupon_usages.sql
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


-- Source: public/tables/coupons.sql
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


-- Source: public/tables/customer_activity.sql
CREATE TABLE "public"."customer_activity" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id" uuid                     NOT NULL,
  "event_type"  text                     NOT NULL,
  "details"     jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "customer_activity_pkey" PRIMARY KEY (id),
  CONSTRAINT "customer_activity_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."customer_activity"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."customer_activity" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customer_activity" TO "postgres";

REVOKE ALL ON TABLE "public"."customer_activity" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customer_activity" TO "service_role";

REVOKE ALL ON TABLE "public"."customer_activity" FROM "anon", "authenticated";


-- Source: public/tables/customer_addresses.sql
CREATE TABLE "public"."customer_addresses" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id"    uuid                     NOT NULL,
  "label"          text,
  "recipient_name" text                     NOT NULL,
  "phone"          text,
  "address_line1"  text                     NOT NULL,
  "address_line2"  text,
  "city"           text                     NOT NULL,
  "region"         text,
  "postal_code"    text,
  "country_code"   character(2)             NOT NULL DEFAULT 'KE'::bpchar,
  "is_default"     boolean                  NOT NULL DEFAULT false,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "customer_addresses_pkey" PRIMARY KEY (id),
  CONSTRAINT "customer_addresses_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."customer_addresses"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "customer_addresses_read_self" ON "public"."customer_addresses"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.customers c
  WHERE ((c.id = customer_addresses.customer_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "authenticated";

GRANT SELECT ON TABLE "public"."customer_addresses" TO "authenticated";

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customer_addresses" TO "postgres";

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customer_addresses" TO "service_role";

REVOKE ALL ON TABLE "public"."customer_addresses" FROM "anon";


-- Source: public/tables/customer_notes.sql
CREATE TABLE "public"."customer_notes" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id" uuid                     NOT NULL,
  "note"        text                     NOT NULL,
  "created_by"  uuid,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "customer_notes_created_by_fkey" FOREIGN KEY (created_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "customer_notes_pkey" PRIMARY KEY (id),
  CONSTRAINT "customer_notes_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."customer_notes"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."customer_notes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customer_notes" TO "postgres";

REVOKE ALL ON TABLE "public"."customer_notes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customer_notes" TO "service_role";

REVOKE ALL ON TABLE "public"."customer_notes" FROM "anon", "authenticated";


-- Source: public/tables/customers.sql
CREATE TABLE "public"."customers" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "user_id"     uuid,
  "full_name"   text                     NOT NULL,
  "email"       text,
  "phone"       text,
  "status"      text                     NOT NULL DEFAULT 'active'::text,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  "archived_at" timestamp with time zone,
  CONSTRAINT "customers_pkey" PRIMARY KEY (id),
  CONSTRAINT "customers_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'blocked'::text, 'archived'::text]))),
  CONSTRAINT "customers_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE SET NULL,
  CONSTRAINT "customers_user_id_key" UNIQUE (user_id)
);

ALTER TABLE "public"."customers"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX customers_email_unique_ci ON public.customers USING btree (lower(email))
  WHERE (email IS NOT NULL);

CREATE TRIGGER customers_set_updated_at
  BEFORE UPDATE ON public.customers
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "customers_read_self" ON "public"."customers"
  FOR SELECT
  TO "authenticated"
  USING ((user_id = auth.uid()));

REVOKE ALL ON TABLE "public"."customers" FROM "authenticated";

GRANT SELECT ON TABLE "public"."customers" TO "authenticated";

REVOKE ALL ON TABLE "public"."customers" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."customers" TO "postgres";

REVOKE ALL ON TABLE "public"."customers" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."customers" TO "service_role";

REVOKE ALL ON TABLE "public"."customers" FROM "anon";


-- Source: public/tables/faq_categories.sql
CREATE TABLE "public"."faq_categories" (
  "id"         uuid    NOT NULL DEFAULT gen_random_uuid(),
  "name"       text    NOT NULL,
  "sort_order" integer NOT NULL DEFAULT 0,
  "is_active"  boolean NOT NULL DEFAULT true,
  CONSTRAINT "faq_categories_name_key" UNIQUE (name),
  CONSTRAINT "faq_categories_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."faq_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "faq_categories_public_read" ON "public"."faq_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((is_active AND (EXISTS ( SELECT 1
   FROM public.faqs f
  WHERE ((f.category_id = faq_categories.id) AND f.is_published)))));

REVOKE ALL ON TABLE "public"."faq_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."faq_categories" TO "anon";

REVOKE ALL ON TABLE "public"."faq_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."faq_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."faq_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."faq_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."faq_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."faq_categories" TO "service_role";


-- Source: public/tables/faqs.sql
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


-- Source: public/tables/inventory_locations.sql
CREATE TABLE "public"."inventory_locations" (
  "id"        uuid    NOT NULL DEFAULT gen_random_uuid(),
  "name"      text    NOT NULL,
  "address"   jsonb   NOT NULL DEFAULT '{}'::jsonb,
  "is_active" boolean NOT NULL DEFAULT true,
  CONSTRAINT "inventory_locations_name_key" UNIQUE (name),
  CONSTRAINT "inventory_locations_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."inventory_locations"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."inventory_locations" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."inventory_locations" TO "postgres";

REVOKE ALL ON TABLE "public"."inventory_locations" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."inventory_locations" TO "service_role";

REVOKE ALL ON TABLE "public"."inventory_locations" FROM "anon", "authenticated";


-- Source: public/tables/inventory_movements.sql
CREATE TABLE "public"."inventory_movements" (
  "id"                uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"        uuid                     NOT NULL,
  "location_id"       uuid                     NOT NULL,
  "receipt_id"        uuid,
  "order_id"          uuid,
  "previous_quantity" integer                  NOT NULL,
  "quantity_changed"  integer                  NOT NULL,
  "new_quantity"      integer                  NOT NULL,
  "movement_type"     text                     NOT NULL,
  "reason"            text                     NOT NULL,
  "actor_id"          uuid,
  "created_at"        timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "inventory_movements_actor_id_fkey" FOREIGN KEY (actor_id) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "inventory_movements_check" CHECK ((new_quantity = (previous_quantity + quantity_changed))),
  CONSTRAINT "inventory_movements_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_movements_movement_type_check"
    CHECK ((movement_type = ANY (ARRAY['receipt'::text, 'sale'::text, 'return'::text, 'damage'::text, 'adjustment'::text, 'transfer_in'::text, 'transfer_out'::text]))),
  CONSTRAINT "inventory_movements_new_quantity_check" CHECK ((new_quantity >= 0)),
  CONSTRAINT "inventory_movements_pkey" PRIMARY KEY (id),
  CONSTRAINT "inventory_movements_previous_quantity_check" CHECK ((previous_quantity >= 0)),
  CONSTRAINT "inventory_movements_quantity_changed_check" CHECK ((quantity_changed <> 0)),
  CONSTRAINT "inventory_movements_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_movements_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_movements_receipt_id_fkey" FOREIGN KEY (receipt_id) REFERENCES public.stock_receipts(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."inventory_movements"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX inventory_movements_product_created_idx ON public.inventory_movements USING btree (product_id, created_at DESC);

REVOKE ALL ON TABLE "public"."inventory_movements" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."inventory_movements" TO "postgres";

REVOKE ALL ON TABLE "public"."inventory_movements" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."inventory_movements" TO "service_role";

REVOKE ALL ON TABLE "public"."inventory_movements" FROM "anon", "authenticated";


-- Source: public/tables/inventory.sql
CREATE TABLE "public"."inventory" (
  "product_id"  uuid                     NOT NULL,
  "location_id" uuid                     NOT NULL,
  "quantity"    integer                  NOT NULL DEFAULT 0,
  "updated_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "inventory_pkey" PRIMARY KEY (product_id, location_id),
  CONSTRAINT "inventory_quantity_check" CHECK ((quantity >= 0)),
  CONSTRAINT "inventory_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "inventory_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."inventory"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."inventory" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."inventory" TO "postgres";

REVOKE ALL ON TABLE "public"."inventory" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."inventory" TO "service_role";

REVOKE ALL ON TABLE "public"."inventory" FROM "anon", "authenticated";


-- Source: public/tables/media_assets.sql
CREATE TABLE "public"."media_assets" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "storage_path" text                     NOT NULL,
  "bucket_name"  text                     NOT NULL,
  "media_type"   text                     NOT NULL,
  "alt_text"     text,
  "metadata"     jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "is_public"    boolean                  NOT NULL DEFAULT false,
  "uploaded_by"  uuid,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "media_assets_pkey" PRIMARY KEY (id),
  CONSTRAINT "media_assets_storage_path_key" UNIQUE (storage_path),
  CONSTRAINT "media_assets_uploaded_by_fkey" FOREIGN KEY (uploaded_by) REFERENCES public.app_users(id) ON DELETE SET NULL
);

ALTER TABLE "public"."media_assets"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."media_assets" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."media_assets" TO "postgres";

REVOKE ALL ON TABLE "public"."media_assets" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."media_assets" TO "service_role";

REVOKE ALL ON TABLE "public"."media_assets" FROM "anon", "authenticated";


-- Source: public/tables/navigation_items.sql
CREATE TABLE "public"."navigation_items" (
  "id"         uuid    NOT NULL DEFAULT gen_random_uuid(),
  "menu_id"    uuid    NOT NULL,
  "parent_id"  uuid,
  "label"      text    NOT NULL,
  "href"       text    NOT NULL,
  "sort_order" integer NOT NULL DEFAULT 0,
  "is_active"  boolean NOT NULL DEFAULT true,
  CONSTRAINT "navigation_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "navigation_items_parent_id_fkey" FOREIGN KEY (parent_id) REFERENCES public.navigation_items(id) ON DELETE RESTRICT,
  CONSTRAINT "navigation_items_menu_id_fkey" FOREIGN KEY (menu_id) REFERENCES public.navigation_menus(id) ON DELETE CASCADE
);

ALTER TABLE "public"."navigation_items"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "navigation_items_public_read" ON "public"."navigation_items"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((is_active AND (EXISTS ( SELECT 1
   FROM public.navigation_menus m
  WHERE ((m.id = navigation_items.menu_id) AND m.is_active)))));

REVOKE ALL ON TABLE "public"."navigation_items" FROM "anon";

GRANT SELECT ON TABLE "public"."navigation_items" TO "anon";

REVOKE ALL ON TABLE "public"."navigation_items" FROM "authenticated";

GRANT SELECT ON TABLE "public"."navigation_items" TO "authenticated";

REVOKE ALL ON TABLE "public"."navigation_items" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."navigation_items" TO "postgres";

REVOKE ALL ON TABLE "public"."navigation_items" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."navigation_items" TO "service_role";


-- Source: public/tables/navigation_menus.sql
CREATE TABLE "public"."navigation_menus" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"       text                     NOT NULL,
  "location"   text                     NOT NULL,
  "is_active"  boolean                  NOT NULL DEFAULT true,
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "navigation_menus_name_key" UNIQUE (name),
  CONSTRAINT "navigation_menus_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."navigation_menus"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "navigation_menus_public_read" ON "public"."navigation_menus"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_active);

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "anon";

GRANT SELECT ON TABLE "public"."navigation_menus" TO "anon";

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "authenticated";

GRANT SELECT ON TABLE "public"."navigation_menus" TO "authenticated";

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."navigation_menus" TO "postgres";

REVOKE ALL ON TABLE "public"."navigation_menus" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."navigation_menus" TO "service_role";


-- Source: public/tables/notification_logs.sql
CREATE TABLE "public"."notification_logs" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "notification_id"    uuid,
  "channel"            text                     NOT NULL,
  "provider_reference" text,
  "status"             text                     NOT NULL,
  "error_message"      text,
  "attempted_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "notification_logs_pkey" PRIMARY KEY (id),
  CONSTRAINT "notification_logs_status_check" CHECK ((status = ANY (ARRAY['queued'::text, 'sent'::text, 'failed'::text]))),
  CONSTRAINT "notification_logs_notification_id_fkey" FOREIGN KEY (notification_id) REFERENCES public.notifications(id) ON DELETE SET NULL
);

ALTER TABLE "public"."notification_logs"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."notification_logs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notification_logs" TO "postgres";

REVOKE ALL ON TABLE "public"."notification_logs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."notification_logs" TO "service_role";

REVOKE ALL ON TABLE "public"."notification_logs" FROM "anon", "authenticated";


-- Source: public/tables/notification_templates.sql
CREATE TABLE "public"."notification_templates" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "event_type" text                     NOT NULL,
  "channel"    text                     NOT NULL,
  "subject"    text,
  "body"       text                     NOT NULL,
  "is_active"  boolean                  NOT NULL DEFAULT true,
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "notification_templates_channel_check" CHECK ((channel = ANY (ARRAY['email'::text, 'sms'::text, 'push'::text]))),
  CONSTRAINT "notification_templates_event_type_key" UNIQUE (event_type),
  CONSTRAINT "notification_templates_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."notification_templates"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."notification_templates" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notification_templates" TO "postgres";

REVOKE ALL ON TABLE "public"."notification_templates" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."notification_templates" TO "service_role";

REVOKE ALL ON TABLE "public"."notification_templates" FROM "anon", "authenticated";


-- Source: public/tables/notifications.sql
CREATE TABLE "public"."notifications" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_id"  uuid,
  "event_type"   text                     NOT NULL,
  "payload"      jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "status"       text                     NOT NULL DEFAULT 'queued'::text,
  "retry_count"  integer                  NOT NULL DEFAULT 0,
  "scheduled_at" timestamp with time zone,
  "sent_at"      timestamp with time zone,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "notifications_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "notifications_pkey" PRIMARY KEY (id),
  CONSTRAINT "notifications_retry_count_check" CHECK ((retry_count >= 0)),
  CONSTRAINT "notifications_status_check" CHECK ((status = ANY (ARRAY['queued'::text, 'sending'::text, 'sent'::text, 'failed'::text])))
);

ALTER TABLE "public"."notifications"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."notifications" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."notifications" TO "postgres";

REVOKE ALL ON TABLE "public"."notifications" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."notifications" TO "service_role";

REVOKE ALL ON TABLE "public"."notifications" FROM "anon", "authenticated";


-- Source: public/tables/order_addresses.sql
CREATE TABLE "public"."order_addresses" (
  "id"             uuid         NOT NULL DEFAULT gen_random_uuid(),
  "order_id"       uuid         NOT NULL,
  "address_type"   text         NOT NULL,
  "recipient_name" text         NOT NULL,
  "phone"          text,
  "address_line1"  text         NOT NULL,
  "address_line2"  text,
  "city"           text         NOT NULL,
  "region"         text,
  "postal_code"    text,
  "country_code"   character(2) NOT NULL DEFAULT 'KE'::bpchar,
  CONSTRAINT "order_addresses_address_type_check" CHECK ((address_type = ANY (ARRAY['billing'::text, 'shipping'::text]))),
  CONSTRAINT "order_addresses_order_id_address_type_key" UNIQUE (order_id, address_type),
  CONSTRAINT "order_addresses_pkey" PRIMARY KEY (id),
  CONSTRAINT "order_addresses_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."order_addresses"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "order_addresses_read_self" ON "public"."order_addresses"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.orders o
     JOIN public.customers c ON ((c.id = o.customer_id)))
  WHERE ((o.id = order_addresses.order_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."order_addresses" FROM "authenticated";

GRANT SELECT ON TABLE "public"."order_addresses" TO "authenticated";

REVOKE ALL ON TABLE "public"."order_addresses" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."order_addresses" TO "postgres";

REVOKE ALL ON TABLE "public"."order_addresses" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."order_addresses" TO "service_role";

REVOKE ALL ON TABLE "public"."order_addresses" FROM "anon";


-- Source: public/tables/order_items.sql
CREATE TABLE "public"."order_items" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_id"     uuid                     NOT NULL,
  "product_id"   uuid,
  "variant_id"   uuid,
  "product_name" text                     NOT NULL,
  "sku"          text                     NOT NULL,
  "quantity"     integer                  NOT NULL,
  "unit_price"   numeric(12,2)            NOT NULL,
  "line_total"   numeric(12,2)            NOT NULL,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "order_items_line_total_check" CHECK ((line_total >= (0)::numeric)),
  CONSTRAINT "order_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "order_items_quantity_check" CHECK ((quantity > 0)),
  CONSTRAINT "order_items_unit_price_check" CHECK ((unit_price >= (0)::numeric)),
  CONSTRAINT "order_items_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT,
  CONSTRAINT "order_items_variant_id_fkey" FOREIGN KEY (variant_id) REFERENCES public.product_variants(id) ON DELETE SET NULL,
  CONSTRAINT "order_items_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE SET NULL
);

ALTER TABLE "public"."order_items"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "order_items_read_self" ON "public"."order_items"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.orders o
     JOIN public.customers c ON ((c.id = o.customer_id)))
  WHERE ((o.id = order_items.order_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."order_items" FROM "authenticated";

GRANT SELECT ON TABLE "public"."order_items" TO "authenticated";

REVOKE ALL ON TABLE "public"."order_items" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."order_items" TO "postgres";

REVOKE ALL ON TABLE "public"."order_items" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."order_items" TO "service_role";

REVOKE ALL ON TABLE "public"."order_items" FROM "anon";


-- Source: public/tables/order_status_history.sql
CREATE TABLE "public"."order_status_history" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_id"   uuid                     NOT NULL,
  "old_status" text,
  "new_status" text                     NOT NULL,
  "changed_by" uuid,
  "note"       text,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "order_status_history_changed_by_fkey" FOREIGN KEY (changed_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "order_status_history_pkey" PRIMARY KEY (id),
  CONSTRAINT "order_status_history_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."order_status_history"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."order_status_history" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."order_status_history" TO "postgres";

REVOKE ALL ON TABLE "public"."order_status_history" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."order_status_history" TO "service_role";

REVOKE ALL ON TABLE "public"."order_status_history" FROM "anon", "authenticated";


-- Source: public/tables/orders.sql
CREATE TABLE "public"."orders" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_number"       text                     NOT NULL,
  "customer_id"        uuid,
  "guest_name"         text,
  "guest_email"        text,
  "guest_phone"        text,
  "subtotal"           numeric(12,2)            NOT NULL,
  "discount"           numeric(12,2)            NOT NULL DEFAULT 0,
  "delivery_fee"       numeric(12,2)            NOT NULL DEFAULT 0,
  "tax"                numeric(12,2)            NOT NULL DEFAULT 0,
  "grand_total"        numeric(12,2)            NOT NULL,
  "currency"           character(3)             NOT NULL DEFAULT 'KES'::bpchar,
  "payment_status"     text                     NOT NULL DEFAULT 'unpaid'::text,
  "status"             text                     NOT NULL DEFAULT 'pending'::text,
  "delivery_method"    text,
  "tracking_reference" text,
  "created_at"         timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"         timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "orders_check" CHECK (((customer_id IS NOT NULL) OR (guest_email IS NOT NULL) OR (guest_phone IS NOT NULL))),
  CONSTRAINT "orders_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "orders_delivery_fee_check" CHECK ((delivery_fee >= (0)::numeric)),
  CONSTRAINT "orders_discount_check" CHECK ((discount >= (0)::numeric)),
  CONSTRAINT "orders_grand_total_check" CHECK ((grand_total >= (0)::numeric)),
  CONSTRAINT "orders_order_number_key" UNIQUE (order_number),
  CONSTRAINT "orders_payment_status_check"
    CHECK ((payment_status = ANY (ARRAY['unpaid'::text, 'pending'::text, 'paid'::text, 'partially_refunded'::text, 'refunded'::text, 'failed'::text]))),
  CONSTRAINT "orders_pkey" PRIMARY KEY (id),
  CONSTRAINT "orders_status_check"
    CHECK ((status = ANY (ARRAY['pending'::text, 'confirmed'::text, 'processing'::text, 'shipped'::text, 'delivered'::text, 'cancelled'::text, 'returned'::text]))),
  CONSTRAINT "orders_subtotal_check" CHECK ((subtotal >= (0)::numeric)),
  CONSTRAINT "orders_tax_check" CHECK ((tax >= (0)::numeric))
);

ALTER TABLE "public"."orders"
  ENABLE ROW LEVEL SECURITY;

CREATE INDEX orders_customer_created_idx ON public.orders USING btree (customer_id, created_at DESC);

CREATE INDEX orders_status_created_idx ON public.orders USING btree (status, created_at DESC);

CREATE TRIGGER orders_set_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "orders_read_self" ON "public"."orders"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.customers c
  WHERE ((c.id = orders.customer_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."orders" FROM "authenticated";

GRANT SELECT ON TABLE "public"."orders" TO "authenticated";

REVOKE ALL ON TABLE "public"."orders" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."orders" TO "postgres";

REVOKE ALL ON TABLE "public"."orders" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."orders" TO "service_role";

REVOKE ALL ON TABLE "public"."orders" FROM "anon";


-- Source: public/tables/page_sections.sql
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


-- Source: public/tables/pages.sql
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


-- Source: public/tables/payment_transactions.sql
CREATE TABLE "public"."payment_transactions" (
  "id"                      uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "payment_id"              uuid                     NOT NULL,
  "transaction_type"        text                     NOT NULL,
  "provider_transaction_id" text,
  "amount"                  numeric(12,2)            NOT NULL,
  "status"                  text                     NOT NULL,
  "payload"                 jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "occurred_at"             timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "payment_transactions_amount_check" CHECK ((amount >= (0)::numeric)),
  CONSTRAINT "payment_transactions_pkey" PRIMARY KEY (id),
  CONSTRAINT "payment_transactions_payment_id_fkey" FOREIGN KEY (payment_id) REFERENCES public.payments(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."payment_transactions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."payment_transactions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."payment_transactions" TO "postgres";

REVOKE ALL ON TABLE "public"."payment_transactions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."payment_transactions" TO "service_role";

REVOKE ALL ON TABLE "public"."payment_transactions" FROM "anon", "authenticated";


-- Source: public/tables/payments.sql
CREATE TABLE "public"."payments" (
  "id"                  uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "order_id"            uuid                     NOT NULL,
  "provider"            text                     NOT NULL,
  "status"              text                     NOT NULL DEFAULT 'initiated'::text,
  "amount"              numeric(12,2)            NOT NULL,
  "currency"            character(3)             NOT NULL DEFAULT 'KES'::bpchar,
  "provider_reference"  text,
  "verification_status" text                     NOT NULL DEFAULT 'unverified'::text,
  "created_at"          timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"          timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "payments_amount_check" CHECK ((amount > (0)::numeric)),
  CONSTRAINT "payments_order_id_fkey" FOREIGN KEY (order_id) REFERENCES public.orders(id) ON DELETE RESTRICT,
  CONSTRAINT "payments_pkey" PRIMARY KEY (id),
  CONSTRAINT "payments_provider_check" CHECK ((provider = ANY (ARRAY['mpesa'::text, 'bank_transfer'::text, 'cash_on_delivery'::text, 'card'::text, 'other'::text]))),
  CONSTRAINT "payments_status_check"
    CHECK ((status = ANY (ARRAY['initiated'::text, 'pending'::text, 'verified'::text, 'failed'::text, 'cancelled'::text, 'refunded'::text, 'partially_refunded'::text]))),
  CONSTRAINT "payments_verification_status_check" CHECK ((verification_status = ANY (ARRAY['unverified'::text, 'verified'::text, 'rejected'::text])))
);

ALTER TABLE "public"."payments"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX payments_provider_reference_unique ON public.payments USING btree (PROVIDER, provider_reference)
  WHERE (provider_reference IS NOT NULL);

CREATE TRIGGER payments_set_updated_at
  BEFORE UPDATE ON public.payments
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "payments_read_self" ON "public"."payments"
  FOR SELECT
  TO "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.orders o
     JOIN public.customers c ON ((c.id = o.customer_id)))
  WHERE ((o.id = payments.order_id) AND (c.user_id = auth.uid())))));

REVOKE ALL ON TABLE "public"."payments" FROM "authenticated";

GRANT SELECT ON TABLE "public"."payments" TO "authenticated";

REVOKE ALL ON TABLE "public"."payments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."payments" TO "postgres";

REVOKE ALL ON TABLE "public"."payments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."payments" TO "service_role";

REVOKE ALL ON TABLE "public"."payments" FROM "anon";


-- Source: public/tables/permissions.sql
CREATE TABLE "public"."permissions" (
  "id"          uuid NOT NULL DEFAULT gen_random_uuid(),
  "code"        text NOT NULL,
  "description" text,
  CONSTRAINT "permissions_code_key" UNIQUE (code),
  CONSTRAINT "permissions_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."permissions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."permissions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."permissions" TO "postgres";

REVOKE ALL ON TABLE "public"."permissions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."permissions" TO "service_role";

REVOKE ALL ON TABLE "public"."permissions" FROM "anon", "authenticated";


-- Source: public/tables/product_categories.sql
CREATE TABLE "public"."product_categories" (
  "product_id"  uuid NOT NULL,
  "category_id" uuid NOT NULL,
  CONSTRAINT "product_categories_category_id_fkey" FOREIGN KEY (category_id) REFERENCES public.categories(id) ON DELETE RESTRICT,
  CONSTRAINT "product_categories_pkey" PRIMARY KEY (product_id, category_id),
  CONSTRAINT "product_categories_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

ALTER TABLE "public"."product_categories"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "product_categories_public_read" ON "public"."product_categories"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_categories.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_categories" FROM "anon";

GRANT SELECT ON TABLE "public"."product_categories" TO "anon";

REVOKE ALL ON TABLE "public"."product_categories" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_categories" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_categories" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_categories" TO "postgres";

REVOKE ALL ON TABLE "public"."product_categories" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_categories" TO "service_role";


-- Source: public/tables/product_compatibility.sql
CREATE TABLE "public"."product_compatibility" (
  "id"                   uuid NOT NULL DEFAULT gen_random_uuid(),
  "product_id"           uuid NOT NULL,
  "vehicle_year_id"      uuid NOT NULL,
  "engine_specification" text,
  "notes"                text,
  CONSTRAINT "product_compatibility_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_compatibility_product_id_vehicle_year_id_engine_spe_key" UNIQUE (product_id, vehicle_year_id, engine_specification),
  CONSTRAINT "product_compatibility_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE,
  CONSTRAINT "product_compatibility_vehicle_year_id_fkey" FOREIGN KEY (vehicle_year_id) REFERENCES public.vehicle_years(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."product_compatibility"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "compatibility_public_read" ON "public"."product_compatibility"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_compatibility.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "anon";

GRANT SELECT ON TABLE "public"."product_compatibility" TO "anon";

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_compatibility" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_compatibility" TO "postgres";

REVOKE ALL ON TABLE "public"."product_compatibility" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_compatibility" TO "service_role";


-- Source: public/tables/product_images.sql
CREATE TABLE "public"."product_images" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id" uuid                     NOT NULL,
  "url"        text                     NOT NULL,
  "alt_text"   text,
  "sort_order" integer                  NOT NULL DEFAULT 0,
  "is_primary" boolean                  NOT NULL DEFAULT false,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "product_images_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_images_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

ALTER TABLE "public"."product_images"
  ENABLE ROW LEVEL SECURITY;

CREATE UNIQUE INDEX product_one_primary_image ON public.product_images USING btree (product_id)
  WHERE is_primary;

CREATE POLICY "product_images_public_read" ON "public"."product_images"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_images.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_images" FROM "anon";

GRANT SELECT ON TABLE "public"."product_images" TO "anon";

REVOKE ALL ON TABLE "public"."product_images" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_images" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_images" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_images" TO "postgres";

REVOKE ALL ON TABLE "public"."product_images" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_images" TO "service_role";


-- Source: public/tables/product_reviews.sql
CREATE TABLE "public"."product_reviews" (
  "id"                uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"        uuid                     NOT NULL,
  "customer_id"       uuid,
  "order_item_id"     uuid,
  "rating"            smallint                 NOT NULL,
  "title"             text,
  "body"              text,
  "verified_purchase" boolean                  NOT NULL DEFAULT false,
  "moderation_status" text                     NOT NULL DEFAULT 'pending'::text,
  "created_at"        timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "product_reviews_check" CHECK (((customer_id IS NOT NULL) OR (order_item_id IS NOT NULL))),
  CONSTRAINT "product_reviews_customer_id_fkey" FOREIGN KEY (customer_id) REFERENCES public.customers(id) ON DELETE SET NULL,
  CONSTRAINT "product_reviews_moderation_status_check" CHECK ((moderation_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text]))),
  CONSTRAINT "product_reviews_order_item_id_fkey" FOREIGN KEY (order_item_id) REFERENCES public.order_items(id) ON DELETE RESTRICT,
  CONSTRAINT "product_reviews_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_reviews_rating_check" CHECK (((rating >= 1) AND (rating <= 5))),
  CONSTRAINT "product_reviews_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."product_reviews"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "reviews_public_read" ON "public"."product_reviews"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((moderation_status = 'approved'::text));

REVOKE ALL ON TABLE "public"."product_reviews" FROM "anon";

GRANT SELECT ON TABLE "public"."product_reviews" TO "anon";

REVOKE ALL ON TABLE "public"."product_reviews" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_reviews" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_reviews" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_reviews" TO "postgres";

REVOKE ALL ON TABLE "public"."product_reviews" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_reviews" TO "service_role";


-- Source: public/tables/product_tag_assignments.sql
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


-- Source: public/tables/product_tags.sql
CREATE TABLE "public"."product_tags" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  "slug" text NOT NULL,
  CONSTRAINT "product_tags_name_key" UNIQUE (name),
  CONSTRAINT "product_tags_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_tags_slug_key" UNIQUE (slug)
);

ALTER TABLE "public"."product_tags"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "product_tags_public_read" ON "public"."product_tags"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM (public.product_tag_assignments a
     JOIN public.products p ON ((p.id = a.product_id)))
  WHERE ((a.tag_id = product_tags.id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_tags" FROM "anon";

GRANT SELECT ON TABLE "public"."product_tags" TO "anon";

REVOKE ALL ON TABLE "public"."product_tags" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_tags" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_tags" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_tags" TO "postgres";

REVOKE ALL ON TABLE "public"."product_tags" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_tags" TO "service_role";


-- Source: public/tables/product_variants.sql
CREATE TABLE "public"."product_variants" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"     uuid                     NOT NULL,
  "sku"            text                     NOT NULL,
  "name"           text                     NOT NULL,
  "attributes"     jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "price_delta"    numeric(12,2)            NOT NULL DEFAULT 0,
  "stock_quantity" integer                  NOT NULL DEFAULT 0,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "product_variants_pkey" PRIMARY KEY (id),
  CONSTRAINT "product_variants_sku_key" UNIQUE (sku),
  CONSTRAINT "product_variants_stock_quantity_check" CHECK ((stock_quantity >= 0)),
  CONSTRAINT "product_variants_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE
);

ALTER TABLE "public"."product_variants"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER product_variants_set_updated_at
  BEFORE UPDATE ON public.product_variants
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "product_variants_public_read" ON "public"."product_variants"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((EXISTS ( SELECT 1
   FROM public.products p
  WHERE ((p.id = product_variants.product_id) AND (p.status = 'active'::text)))));

REVOKE ALL ON TABLE "public"."product_variants" FROM "anon";

GRANT SELECT ON TABLE "public"."product_variants" TO "anon";

REVOKE ALL ON TABLE "public"."product_variants" FROM "authenticated";

GRANT SELECT ON TABLE "public"."product_variants" TO "authenticated";

REVOKE ALL ON TABLE "public"."product_variants" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."product_variants" TO "postgres";

REVOKE ALL ON TABLE "public"."product_variants" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."product_variants" TO "service_role";


-- Source: public/tables/products.sql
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


-- Source: public/tables/promotion_products.sql
CREATE TABLE "public"."promotion_products" (
  "promotion_id" uuid NOT NULL,
  "product_id"   uuid NOT NULL,
  CONSTRAINT "promotion_products_pkey" PRIMARY KEY (promotion_id, product_id),
  CONSTRAINT "promotion_products_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE CASCADE,
  CONSTRAINT "promotion_products_promotion_id_fkey" FOREIGN KEY (promotion_id) REFERENCES public.promotions(id) ON DELETE CASCADE
);

ALTER TABLE "public"."promotion_products"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."promotion_products" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."promotion_products" TO "postgres";

REVOKE ALL ON TABLE "public"."promotion_products" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."promotion_products" TO "service_role";

REVOKE ALL ON TABLE "public"."promotion_products" FROM "anon", "authenticated";


-- Source: public/tables/promotions.sql
CREATE TABLE "public"."promotions" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"        text                     NOT NULL,
  "description" text,
  "starts_at"   timestamp with time zone,
  "ends_at"     timestamp with time zone,
  "is_active"   boolean                  NOT NULL DEFAULT true,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "promotions_check" CHECK (((ends_at IS NULL) OR (starts_at IS NULL) OR (ends_at > starts_at))),
  CONSTRAINT "promotions_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."promotions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."promotions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."promotions" TO "postgres";

REVOKE ALL ON TABLE "public"."promotions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."promotions" TO "service_role";

REVOKE ALL ON TABLE "public"."promotions" FROM "anon", "authenticated";


-- Source: public/tables/refunds.sql
CREATE TABLE "public"."refunds" (
  "id"                 uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "payment_id"         uuid                     NOT NULL,
  "amount"             numeric(12,2)            NOT NULL,
  "reason"             text,
  "provider_reference" text,
  "status"             text                     NOT NULL DEFAULT 'requested'::text,
  "created_at"         timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "refunds_amount_check" CHECK ((amount > (0)::numeric)),
  CONSTRAINT "refunds_payment_id_fkey" FOREIGN KEY (payment_id) REFERENCES public.payments(id) ON DELETE RESTRICT,
  CONSTRAINT "refunds_pkey" PRIMARY KEY (id),
  CONSTRAINT "refunds_status_check" CHECK ((status = ANY (ARRAY['requested'::text, 'pending'::text, 'succeeded'::text, 'failed'::text])))
);

ALTER TABLE "public"."refunds"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."refunds" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."refunds" TO "postgres";

REVOKE ALL ON TABLE "public"."refunds" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."refunds" TO "service_role";

REVOKE ALL ON TABLE "public"."refunds" FROM "anon", "authenticated";


-- Source: public/tables/report_exports.sql
CREATE TABLE "public"."report_exports" (
  "id"           uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "requested_by" uuid,
  "report_type"  text                     NOT NULL,
  "parameters"   jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "status"       text                     NOT NULL DEFAULT 'queued'::text,
  "storage_path" text,
  "created_at"   timestamp with time zone NOT NULL DEFAULT now(),
  "completed_at" timestamp with time zone,
  CONSTRAINT "report_exports_pkey" PRIMARY KEY (id),
  CONSTRAINT "report_exports_requested_by_fkey" FOREIGN KEY (requested_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "report_exports_status_check" CHECK ((status = ANY (ARRAY['queued'::text, 'processing'::text, 'completed'::text, 'failed'::text])))
);

ALTER TABLE "public"."report_exports"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."report_exports" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."report_exports" TO "postgres";

REVOKE ALL ON TABLE "public"."report_exports" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."report_exports" TO "service_role";

REVOKE ALL ON TABLE "public"."report_exports" FROM "anon", "authenticated";


-- Source: public/tables/review_images.sql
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


-- Source: public/tables/review_responses.sql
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


-- Source: public/tables/role_permissions.sql
CREATE TABLE "public"."role_permissions" (
  "role_id"       uuid NOT NULL,
  "permission_id" uuid NOT NULL,
  CONSTRAINT "role_permissions_permission_id_fkey" FOREIGN KEY (permission_id) REFERENCES public.permissions(id) ON DELETE CASCADE,
  CONSTRAINT "role_permissions_pkey" PRIMARY KEY (role_id, permission_id),
  CONSTRAINT "role_permissions_role_id_fkey" FOREIGN KEY (role_id) REFERENCES public.roles(id) ON DELETE CASCADE
);

ALTER TABLE "public"."role_permissions"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."role_permissions" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."role_permissions" TO "postgres";

REVOKE ALL ON TABLE "public"."role_permissions" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."role_permissions" TO "service_role";

REVOKE ALL ON TABLE "public"."role_permissions" FROM "anon", "authenticated";


-- Source: public/tables/roles.sql
CREATE TABLE "public"."roles" (
  "id"          uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "code"        text                     NOT NULL,
  "name"        text                     NOT NULL,
  "description" text,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "roles_code_key" UNIQUE (code),
  CONSTRAINT "roles_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."roles"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."roles" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."roles" TO "postgres";

REVOKE ALL ON TABLE "public"."roles" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."roles" TO "service_role";

REVOKE ALL ON TABLE "public"."roles" FROM "anon", "authenticated";


-- Source: public/tables/seo_settings.sql
CREATE TABLE "public"."seo_settings" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "resource_type"    text                     NOT NULL,
  "resource_id"      uuid,
  "title"            text,
  "description"      text,
  "canonical_url"    text,
  "robots_directive" text                     NOT NULL DEFAULT 'index,follow'::text,
  "updated_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "seo_settings_pkey" PRIMARY KEY (id),
  CONSTRAINT "seo_settings_resource_type_resource_id_key" UNIQUE (resource_type, resource_id)
);

ALTER TABLE "public"."seo_settings"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."seo_settings" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."seo_settings" TO "postgres";

REVOKE ALL ON TABLE "public"."seo_settings" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."seo_settings" TO "service_role";

REVOKE ALL ON TABLE "public"."seo_settings" FROM "anon", "authenticated";


-- Source: public/tables/services.sql
CREATE TABLE "public"."services" (
  "id"               uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "name"             text                     NOT NULL,
  "description"      text,
  "duration_minutes" integer                  NOT NULL,
  "buffer_minutes"   integer                  NOT NULL DEFAULT 0,
  "status"           text                     NOT NULL DEFAULT 'active'::text,
  "created_at"       timestamp with time zone NOT NULL DEFAULT now(),
  "updated_at"       timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "services_buffer_minutes_check" CHECK ((buffer_minutes >= 0)),
  CONSTRAINT "services_duration_minutes_check" CHECK ((duration_minutes > 0)),
  CONSTRAINT "services_pkey" PRIMARY KEY (id),
  CONSTRAINT "services_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'inactive'::text])))
);

ALTER TABLE "public"."services"
  ENABLE ROW LEVEL SECURITY;

CREATE TRIGGER services_set_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE POLICY "services_public_read" ON "public"."services"
  FOR SELECT
  TO "anon", "authenticated"
  USING ((status = 'active'::text));

REVOKE ALL ON TABLE "public"."services" FROM "anon";

GRANT SELECT ON TABLE "public"."services" TO "anon";

REVOKE ALL ON TABLE "public"."services" FROM "authenticated";

GRANT SELECT ON TABLE "public"."services" TO "authenticated";

REVOKE ALL ON TABLE "public"."services" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."services" TO "postgres";

REVOKE ALL ON TABLE "public"."services" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."services" TO "service_role";


-- Source: public/tables/social_links.sql
CREATE TABLE "public"."social_links" (
  "id"         uuid    NOT NULL DEFAULT gen_random_uuid(),
  "platform"   text    NOT NULL,
  "url"        text    NOT NULL,
  "sort_order" integer NOT NULL DEFAULT 0,
  "is_active"  boolean NOT NULL DEFAULT true,
  CONSTRAINT "social_links_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."social_links"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "social_links_public_read" ON "public"."social_links"
  FOR SELECT
  TO "anon", "authenticated"
  USING (is_active);

REVOKE ALL ON TABLE "public"."social_links" FROM "anon";

GRANT SELECT ON TABLE "public"."social_links" TO "anon";

REVOKE ALL ON TABLE "public"."social_links" FROM "authenticated";

GRANT SELECT ON TABLE "public"."social_links" TO "authenticated";

REVOKE ALL ON TABLE "public"."social_links" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."social_links" TO "postgres";

REVOKE ALL ON TABLE "public"."social_links" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."social_links" TO "service_role";


-- Source: public/tables/stock_adjustments.sql
CREATE TABLE "public"."stock_adjustments" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "product_id"     uuid                     NOT NULL,
  "location_id"    uuid                     NOT NULL,
  "quantity_delta" integer                  NOT NULL,
  "reason"         text                     NOT NULL,
  "approved_by"    uuid,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "stock_adjustments_approved_by_fkey" FOREIGN KEY (approved_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "stock_adjustments_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_adjustments_pkey" PRIMARY KEY (id),
  CONSTRAINT "stock_adjustments_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_adjustments_quantity_delta_check" CHECK ((quantity_delta <> 0))
);

ALTER TABLE "public"."stock_adjustments"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."stock_adjustments" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."stock_adjustments" TO "postgres";

REVOKE ALL ON TABLE "public"."stock_adjustments" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."stock_adjustments" TO "service_role";

REVOKE ALL ON TABLE "public"."stock_adjustments" FROM "anon", "authenticated";


-- Source: public/tables/stock_receipt_items.sql
CREATE TABLE "public"."stock_receipt_items" (
  "id"          uuid          NOT NULL DEFAULT gen_random_uuid(),
  "receipt_id"  uuid          NOT NULL,
  "product_id"  uuid          NOT NULL,
  "location_id" uuid          NOT NULL,
  "quantity"    integer       NOT NULL,
  "unit_cost"   numeric(12,2),
  CONSTRAINT "stock_receipt_items_location_id_fkey" FOREIGN KEY (location_id) REFERENCES public.inventory_locations(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_receipt_items_pkey" PRIMARY KEY (id),
  CONSTRAINT "stock_receipt_items_product_id_fkey" FOREIGN KEY (product_id) REFERENCES public.products(id) ON DELETE RESTRICT,
  CONSTRAINT "stock_receipt_items_quantity_check" CHECK ((quantity > 0)),
  CONSTRAINT "stock_receipt_items_unit_cost_check" CHECK ((unit_cost >= (0)::numeric)),
  CONSTRAINT "stock_receipt_items_receipt_id_fkey" FOREIGN KEY (receipt_id) REFERENCES public.stock_receipts(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."stock_receipt_items"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."stock_receipt_items" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."stock_receipt_items" TO "postgres";

REVOKE ALL ON TABLE "public"."stock_receipt_items" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."stock_receipt_items" TO "service_role";

REVOKE ALL ON TABLE "public"."stock_receipt_items" FROM "anon", "authenticated";


-- Source: public/tables/stock_receipts.sql
CREATE TABLE "public"."stock_receipts" (
  "id"             uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "receipt_number" text                     NOT NULL,
  "supplier_name"  text,
  "status"         text                     NOT NULL DEFAULT 'draft'::text,
  "received_by"    uuid,
  "received_at"    timestamp with time zone,
  "created_at"     timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "stock_receipts_pkey" PRIMARY KEY (id),
  CONSTRAINT "stock_receipts_receipt_number_key" UNIQUE (receipt_number),
  CONSTRAINT "stock_receipts_received_by_fkey" FOREIGN KEY (received_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "stock_receipts_status_check" CHECK ((status = ANY (ARRAY['draft'::text, 'received'::text, 'cancelled'::text])))
);

ALTER TABLE "public"."stock_receipts"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."stock_receipts" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."stock_receipts" TO "postgres";

REVOKE ALL ON TABLE "public"."stock_receipts" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."stock_receipts" TO "service_role";

REVOKE ALL ON TABLE "public"."stock_receipts" FROM "anon", "authenticated";


-- Source: public/tables/system_logs.sql
CREATE TABLE "public"."system_logs" (
  "id"         uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "severity"   text                     NOT NULL,
  "event_type" text                     NOT NULL,
  "message"    text                     NOT NULL,
  "context"    jsonb                    NOT NULL DEFAULT '{}'::jsonb,
  "created_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "system_logs_pkey" PRIMARY KEY (id),
  CONSTRAINT "system_logs_severity_check" CHECK ((severity = ANY (ARRAY['debug'::text, 'info'::text, 'warning'::text, 'error'::text, 'critical'::text])))
);

ALTER TABLE "public"."system_logs"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."system_logs" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."system_logs" TO "postgres";

REVOKE ALL ON TABLE "public"."system_logs" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."system_logs" TO "service_role";

REVOKE ALL ON TABLE "public"."system_logs" FROM "anon", "authenticated";


-- Source: public/tables/testimonials.sql
CREATE TABLE "public"."testimonials" (
  "id"                uuid                     NOT NULL DEFAULT gen_random_uuid(),
  "customer_name"     text                     NOT NULL,
  "quote"             text                     NOT NULL,
  "rating"            smallint,
  "is_featured"       boolean                  NOT NULL DEFAULT false,
  "moderation_status" text                     NOT NULL DEFAULT 'pending'::text,
  "created_at"        timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "testimonials_moderation_status_check" CHECK ((moderation_status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text]))),
  CONSTRAINT "testimonials_pkey" PRIMARY KEY (id),
  CONSTRAINT "testimonials_rating_check" CHECK (((rating IS NULL) OR ((rating >= 1) AND (rating <= 5))))
);

ALTER TABLE "public"."testimonials"
  ENABLE ROW LEVEL SECURITY;

CREATE POLICY "testimonials_public_read" ON "public"."testimonials"
  FOR SELECT
  TO "anon", "authenticated"
  USING (((moderation_status = 'approved'::text) AND is_featured));

REVOKE ALL ON TABLE "public"."testimonials" FROM "anon";

GRANT SELECT ON TABLE "public"."testimonials" TO "anon";

REVOKE ALL ON TABLE "public"."testimonials" FROM "authenticated";

GRANT SELECT ON TABLE "public"."testimonials" TO "authenticated";

REVOKE ALL ON TABLE "public"."testimonials" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."testimonials" TO "postgres";

REVOKE ALL ON TABLE "public"."testimonials" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."testimonials" TO "service_role";


-- Source: public/tables/user_roles.sql
CREATE TABLE "public"."user_roles" (
  "user_id"     uuid                     NOT NULL,
  "role_id"     uuid                     NOT NULL,
  "assigned_by" uuid,
  "created_at"  timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "user_roles_assigned_by_fkey" FOREIGN KEY (assigned_by) REFERENCES public.app_users(id) ON DELETE SET NULL,
  CONSTRAINT "user_roles_pkey" PRIMARY KEY (user_id, role_id),
  CONSTRAINT "user_roles_role_id_fkey" FOREIGN KEY (role_id) REFERENCES public.roles(id) ON DELETE RESTRICT,
  CONSTRAINT "user_roles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES public.app_users(id) ON DELETE RESTRICT
);

ALTER TABLE "public"."user_roles"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."user_roles" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."user_roles" TO "postgres";

REVOKE ALL ON TABLE "public"."user_roles" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."user_roles" TO "service_role";

REVOKE ALL ON TABLE "public"."user_roles" FROM "anon", "authenticated";


-- Source: public/tables/vehicle_makes.sql
CREATE TABLE "public"."vehicle_makes" (
  "id"   uuid NOT NULL DEFAULT gen_random_uuid(),
  "name" text NOT NULL,
  CONSTRAINT "vehicle_makes_name_key" UNIQUE (name),
  CONSTRAINT "vehicle_makes_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."vehicle_makes"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "anon";

GRANT SELECT ON TABLE "public"."vehicle_makes" TO "anon";

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "authenticated";

GRANT SELECT ON TABLE "public"."vehicle_makes" TO "authenticated";

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."vehicle_makes" TO "postgres";

REVOKE ALL ON TABLE "public"."vehicle_makes" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."vehicle_makes" TO "service_role";


-- Source: public/tables/vehicle_models.sql
CREATE TABLE "public"."vehicle_models" (
  "id"      uuid NOT NULL DEFAULT gen_random_uuid(),
  "make_id" uuid NOT NULL,
  "name"    text NOT NULL,
  CONSTRAINT "vehicle_models_make_id_fkey" FOREIGN KEY (make_id) REFERENCES public.vehicle_makes(id) ON DELETE RESTRICT,
  CONSTRAINT "vehicle_models_make_id_name_key" UNIQUE (make_id, name),
  CONSTRAINT "vehicle_models_pkey" PRIMARY KEY (id)
);

ALTER TABLE "public"."vehicle_models"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "anon";

GRANT SELECT ON TABLE "public"."vehicle_models" TO "anon";

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "authenticated";

GRANT SELECT ON TABLE "public"."vehicle_models" TO "authenticated";

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."vehicle_models" TO "postgres";

REVOKE ALL ON TABLE "public"."vehicle_models" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."vehicle_models" TO "service_role";


-- Source: public/tables/vehicle_years.sql
CREATE TABLE "public"."vehicle_years" (
  "id"       uuid     NOT NULL DEFAULT gen_random_uuid(),
  "model_id" uuid     NOT NULL,
  "year"     smallint NOT NULL,
  CONSTRAINT "vehicle_years_model_id_fkey" FOREIGN KEY (model_id) REFERENCES public.vehicle_models(id) ON DELETE CASCADE,
  CONSTRAINT "vehicle_years_model_id_year_key" UNIQUE (model_id, year),
  CONSTRAINT "vehicle_years_pkey" PRIMARY KEY (id),
  CONSTRAINT "vehicle_years_year_check" CHECK (((year >= 1900) AND (year <= 2200)))
);

ALTER TABLE "public"."vehicle_years"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "anon";

GRANT SELECT ON TABLE "public"."vehicle_years" TO "anon";

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "authenticated";

GRANT SELECT ON TABLE "public"."vehicle_years" TO "authenticated";

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."vehicle_years" TO "postgres";

REVOKE ALL ON TABLE "public"."vehicle_years" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."vehicle_years" TO "service_role";


-- Source: public/tables/website_settings.sql
CREATE TABLE "public"."website_settings" (
  "key"        text                     NOT NULL,
  "value"      jsonb                    NOT NULL,
  "updated_by" uuid,
  "updated_at" timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT "website_settings_pkey" PRIMARY KEY (key),
  CONSTRAINT "website_settings_updated_by_fkey" FOREIGN KEY (updated_by) REFERENCES public.app_users(id) ON DELETE SET NULL
);

ALTER TABLE "public"."website_settings"
  ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "public"."website_settings" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."website_settings" TO "postgres";

REVOKE ALL ON TABLE "public"."website_settings" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."website_settings" TO "service_role";

REVOKE ALL ON TABLE "public"."website_settings" FROM "anon", "authenticated";


-- Source: public/functions/has_app_role.sql
CREATE OR REPLACE FUNCTION public.has_app_role (
  required_code text
)
  RETURNS boolean
  LANGUAGE sql
  STABLE
  SECURITY DEFINER
  SET search_path TO 'public', 'pg_temp'
  AS $function$ SELECT EXISTS(SELECT 1 FROM public.user_roles ur JOIN public.roles r ON r.id=ur.role_id WHERE ur.user_id=auth.uid() AND r.code=required_code) $function$;

REVOKE ALL ON FUNCTION "public"."has_app_role"(text) FROM PUBLIC, "anon", "service_role";

GRANT EXECUTE ON FUNCTION "public"."has_app_role"(text) TO "authenticated";

REVOKE ALL ON FUNCTION "public"."has_app_role"(text) FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."has_app_role"(text) TO "postgres";


-- Source: public/functions/set_updated_at.sql
CREATE OR REPLACE FUNCTION public.set_updated_at()
  RETURNS TRIGGER
  LANGUAGE plpgsql
  AS $function$ BEGIN NEW.updated_at=now(); RETURN NEW; END $function$;

GRANT EXECUTE ON FUNCTION "public"."set_updated_at"() TO PUBLIC;

REVOKE ALL ON FUNCTION "public"."set_updated_at"() FROM "postgres";

GRANT EXECUTE ON FUNCTION "public"."set_updated_at"() TO "postgres";

REVOKE ALL ON FUNCTION "public"."set_updated_at"() FROM "anon", "authenticated", "service_role";


-- Source: public/default_privileges.sql
ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" REVOKE ALL ON FUNCTIONS FROM PUBLIC;

ALTER DEFAULT PRIVILEGES FOR ROLE "postgres" IN SCHEMA "public" GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLES TO "service_role";
