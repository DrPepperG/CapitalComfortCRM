import { numeric, pgTable, timestamp, varchar } from 'drizzle-orm/pg-core'

export const states = pgTable('states', {
    code: varchar('code', { length: 3 }).primaryKey(),
    name: varchar('name', { length: 100 }),
    taxRate: numeric('rate', { precision: 5, scale: 4 }).default('0.0'),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull()
})
