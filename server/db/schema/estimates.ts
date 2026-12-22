import { pgTable, text, timestamp, uuid, varchar, integer } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import { properties } from './properties'

export const estimates = pgTable('estimates', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),

    propertyId: uuid('property_id').references(() => properties.id).notNull(),

    notes: text('notes'),
    type: varchar('type', { length: 255 }).default('individual').notNull(),
    version: integer('version').default(1).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at')
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull()
})
