import { sql } from 'drizzle-orm'
import { pgTable, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'

// #region Declaration central
// Declare database types
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
// #endregion

export const users = pgTable('users', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),
    email: varchar('email', { length: 256 }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull()
})
