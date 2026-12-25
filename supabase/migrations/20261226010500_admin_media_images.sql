ALTER TABLE public.blog_posts
  ADD COLUMN featured_image_url text,
  ADD COLUMN featured_image_alt text;

CREATE POLICY "admin_manage_product_images" ON public.product_images
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.product_images TO authenticated;

CREATE POLICY "admin_manage_media_assets" ON public.media_assets
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.media_assets TO authenticated;

INSERT INTO storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
VALUES (
  'applicare-media',
  'Applicare media',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']::text[]
)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "admin_manage_applicare_media_objects" ON storage.objects
  FOR ALL TO authenticated
  USING (
    bucket_id = 'applicare-media'
    AND public.has_app_role('admin')
  )
  WITH CHECK (
    bucket_id = 'applicare-media'
    AND public.has_app_role('admin')
  );
