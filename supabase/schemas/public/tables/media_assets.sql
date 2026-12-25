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

CREATE POLICY "admin_manage_media_assets" ON public.media_assets
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));

REVOKE ALL ON TABLE "public"."media_assets" FROM "postgres";

GRANT DELETE, INSERT, MAINTAIN, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE ON TABLE "public"."media_assets" TO "postgres";

REVOKE ALL ON TABLE "public"."media_assets" FROM "service_role";

GRANT MAINTAIN, REFERENCES, TRIGGER, TRUNCATE ON TABLE "public"."media_assets" TO "service_role";

REVOKE ALL ON TABLE "public"."media_assets" FROM "anon", "authenticated";

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE "public"."media_assets" TO "authenticated";
