CREATE TABLE "config" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"type" varchar(256),
	"key" varchar(256) UNIQUE,
	"value" json DEFAULT '{}'
);
--> statement-breakpoint
CREATE TABLE "contacts" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"first_name" varchar(256),
	"middle_name" varchar(256),
	"last_name" varchar(256),
	"email" varchar(256),
	"primary_phone_number" text,
	"secondary_phone_number" text,
	"billing_address_line_1" text,
	"billing_address_line_2" text,
	"billing_city" varchar(100),
	"billing_state" varchar(3),
	"billing_postal_code" varchar(20),
	"billing_country_code" varchar(2),
	"notes" text,
	"type" varchar(255) DEFAULT 'individual' NOT NULL,
	"parent_id" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "estimates" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"property_id" uuid NOT NULL,
	"billing_contact_id" uuid NOT NULL,
	"notes" text,
	"type" varchar(255) DEFAULT 'individual' NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"expires_at" timestamp with time zone DEFAULT now() + interval '1 month',
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"address_line_1" text,
	"address_line_2" text,
	"address_city" varchar(100),
	"address_state" varchar(3),
	"address_postal_code" varchar(20),
	"address_country_code" varchar(2),
	"billing_address_line_1" text,
	"billing_address_line_2" text,
	"billing_city" varchar(100),
	"billing_state" varchar(3),
	"billing_postal_code" varchar(20),
	"billing_country_code" varchar(2)
);
--> statement-breakpoint
CREATE TABLE "permissions" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"name" varchar(256) NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "permissions_to_roles" (
	"role_id" uuid,
	"permissions_id" uuid,
	CONSTRAINT "permissions_to_roles_pkey" PRIMARY KEY("role_id","permissions_id")
);
--> statement-breakpoint
CREATE TABLE "roles" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"name" varchar(256) NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "users_to_roles" (
	"user_id" uuid,
	"role_id" uuid,
	CONSTRAINT "users_to_roles_pkey" PRIMARY KEY("user_id","role_id")
);
--> statement-breakpoint
CREATE TABLE "sales_tax" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"name" varchar(255) NOT NULL,
	"state" varchar(3),
	"rate" numeric(5,4) DEFAULT '0.0',
	"type" varchar(255) DEFAULT 'county' NOT NULL,
	"parent_rate" uuid,
	"version" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "states" (
	"code" varchar(3) PRIMARY KEY,
	"name" varchar(100),
	"rate" numeric(5,4) DEFAULT '0.0',
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT uuidv7(),
	"email" varchar(256),
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "contacts" ADD CONSTRAINT "contacts_billing_state_states_code_fkey" FOREIGN KEY ("billing_state") REFERENCES "states"("code");--> statement-breakpoint
ALTER TABLE "estimates" ADD CONSTRAINT "estimates_property_id_properties_id_fkey" FOREIGN KEY ("property_id") REFERENCES "properties"("id");--> statement-breakpoint
ALTER TABLE "estimates" ADD CONSTRAINT "estimates_billing_contact_id_contacts_id_fkey" FOREIGN KEY ("billing_contact_id") REFERENCES "contacts"("id");--> statement-breakpoint
ALTER TABLE "properties" ADD CONSTRAINT "properties_address_state_states_code_fkey" FOREIGN KEY ("address_state") REFERENCES "states"("code");--> statement-breakpoint
ALTER TABLE "properties" ADD CONSTRAINT "properties_billing_state_states_code_fkey" FOREIGN KEY ("billing_state") REFERENCES "states"("code");--> statement-breakpoint
ALTER TABLE "permissions_to_roles" ADD CONSTRAINT "permissions_to_roles_role_id_roles_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "permissions_to_roles" ADD CONSTRAINT "permissions_to_roles_permissions_id_permissions_id_fkey" FOREIGN KEY ("permissions_id") REFERENCES "permissions"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "users_to_roles" ADD CONSTRAINT "users_to_roles_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "users_to_roles" ADD CONSTRAINT "users_to_roles_role_id_roles_id_fkey" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "sales_tax" ADD CONSTRAINT "sales_tax_state_states_code_fkey" FOREIGN KEY ("state") REFERENCES "states"("code");