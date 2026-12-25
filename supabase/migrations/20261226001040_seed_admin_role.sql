INSERT INTO public.roles (code, name, description)
VALUES ('admin', 'Administrator', 'Access to the Applicare administration workspace')
ON CONFLICT (code) DO NOTHING;
