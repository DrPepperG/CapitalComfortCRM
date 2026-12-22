import { json, pgTable, uuid, varchar } from 'drizzle-orm/pg-core'

// Declare database types
export type Config = typeof config.$inferSelect
export type NewConfig = typeof config.$inferInsert
// #endregion

export const config = pgTable('config', {
    id: uuid('id').defaultRandom().primaryKey(),
    type: varchar('type', { length: 256 }),
    key: varchar('key', { length: 256 }).unique(),
    value: json('value').default({})
})
