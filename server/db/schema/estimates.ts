import { pgTable, text, timestamp, uuid, varchar, integer } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import { properties } from './properties'
import { contacts } from './contacts'

export const estimates = pgTable('estimates', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),

    propertyId: uuid('property_id').references(() => properties.id).notNull(),
    billingContactId: uuid('billing_contact_id').references(() => contacts.id).notNull(),

    notes: text('notes'),
    type: varchar('type', { length: 255 }).default('individual').notNull(),
    version: integer('version').default(1).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true })
        .notNull()
        .default(sql`now() + interval '1 month'`),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull()
})
