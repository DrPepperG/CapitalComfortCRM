import { pgTable, text, timestamp, uuid, varchar, integer } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import { states } from './states'

export const contacts = pgTable('contacts', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),
    first_name: varchar({ length: 256 }),
    middle_name: varchar({ length: 256 }),
    last_name: varchar({ length: 256 }),

    email: varchar({ length: 256 }),
    primaryPhoneNumber: text('primary_phone_number'),
    secondaryPhoneNumber: text('secondary_phone_number'),

    billingAddressLine1: text('billing_address_line_1'),
    billingAddressLine2: text('billing_address_line_2'),
    billingCity: varchar('billing_city', { length: 100 }),
    billingState: varchar('billing_state', { length: 3 }).references(() => states.code),
    billingPostalCode: varchar('billing_postal_code', { length: 20 }),
    billingCountryCode: varchar('billing_country_code', { length: 2 }),

    notes: text('notes'),
    type: varchar('type', { length: 255 }).default('individual').notNull(),
    parentId: uuid('parent_id'),
    version: integer('version').default(1).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull()
})
