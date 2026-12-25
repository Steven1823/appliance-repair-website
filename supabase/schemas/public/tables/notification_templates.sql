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
