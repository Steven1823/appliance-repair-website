-- Admin-managed catalog and content tables.
CREATE POLICY "admin_manage_products" ON public.products
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.products TO authenticated;

CREATE POLICY "admin_manage_categories" ON public.categories
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.categories TO authenticated;

CREATE POLICY "admin_manage_brands" ON public.brands
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.brands TO authenticated;

CREATE POLICY "admin_manage_pages" ON public.pages
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.pages TO authenticated;

CREATE POLICY "admin_manage_page_sections" ON public.page_sections
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.page_sections TO authenticated;

CREATE POLICY "admin_manage_blog_posts" ON public.blog_posts
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.blog_posts TO authenticated;

CREATE POLICY "admin_manage_faqs" ON public.faqs
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.faqs TO authenticated;

CREATE POLICY "admin_manage_testimonials" ON public.testimonials
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.testimonials TO authenticated;

CREATE POLICY "admin_manage_website_settings" ON public.website_settings
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.website_settings TO authenticated;

CREATE POLICY "admin_manage_services" ON public.services
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.services TO authenticated;

CREATE POLICY "admin_manage_business_hours" ON public.business_hours
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.business_hours TO authenticated;

CREATE POLICY "admin_manage_contact_information" ON public.contact_information
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.contact_information TO authenticated;

CREATE POLICY "admin_manage_social_links" ON public.social_links
  FOR ALL TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE public.social_links TO authenticated;

-- Orders are visible to admins and operational fields can be updated, but payment
-- state and order history remain controlled by payment verification workflows.
CREATE POLICY "admin_read_orders" ON public.orders
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
CREATE POLICY "admin_update_orders" ON public.orders
  FOR UPDATE TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.orders TO authenticated;
GRANT UPDATE (status, delivery_method, tracking_reference) ON TABLE public.orders TO authenticated;

CREATE POLICY "admin_read_order_items" ON public.order_items
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.order_items TO authenticated;

CREATE POLICY "admin_read_order_addresses" ON public.order_addresses
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.order_addresses TO authenticated;

CREATE POLICY "admin_read_order_status_history" ON public.order_status_history
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.order_status_history TO authenticated;

-- Appointment status is editable by admins; records are retained for auditability.
CREATE POLICY "admin_read_appointments" ON public.appointments
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
CREATE POLICY "admin_update_appointments" ON public.appointments
  FOR UPDATE TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.appointments TO authenticated;
GRANT UPDATE (status) ON TABLE public.appointments TO authenticated;

-- Customer records may be corrected or archived, but not hard-deleted in the UI.
CREATE POLICY "admin_read_customers" ON public.customers
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
CREATE POLICY "admin_update_customers" ON public.customers
  FOR UPDATE TO authenticated
  USING (public.has_app_role('admin'))
  WITH CHECK (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.customers TO authenticated;
GRANT UPDATE (full_name, email, phone, status) ON TABLE public.customers TO authenticated;

CREATE POLICY "admin_read_customer_addresses" ON public.customer_addresses
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.customer_addresses TO authenticated;

-- Payment and refund data is visible to admins but remains immutable through the
-- browser client so it cannot bypass provider verification or refund workflows.
CREATE POLICY "admin_read_payments" ON public.payments
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.payments TO authenticated;

CREATE POLICY "admin_read_payment_transactions" ON public.payment_transactions
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.payment_transactions TO authenticated;

CREATE POLICY "admin_read_refunds" ON public.refunds
  FOR SELECT TO authenticated
  USING (public.has_app_role('admin'));
GRANT SELECT ON TABLE public.refunds TO authenticated;
