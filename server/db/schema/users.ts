import { pgTable, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'

// #region Declaration central
// Declare database types
export type User = typeof users.$inferSelect
export type NewUser = typeof users.$inferInsert
// #endregion

export const users = pgTable('users', {
    id: uuid('id').defaultRandom().primaryKey(),
    email: varchar('email', { length: 256 }),
    createdAt: timestamp('created_at').defaultNow().notNull()
})
