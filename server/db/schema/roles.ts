import { pgTable, primaryKey, uuid, varchar } from 'drizzle-orm/pg-core'
import { users } from './users'
import { sql } from 'drizzle-orm'

export const roles = pgTable('roles', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),
    name: varchar('name', { length: 256 }).notNull().unique()
})

export const permissions = pgTable('permissions', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),
    name: varchar('name', { length: 256 }).notNull().unique()
})

export const permissionsToRoles = pgTable(
    'permissions_to_roles',
    {
        roleId: uuid('role_id')
            .notNull()
            .references(() => roles.id, { onDelete: 'cascade' }),
        permissionId: uuid('permissions_id')
            .notNull()
            .references(() => permissions.id, { onDelete: 'cascade' })
    },
    t => [primaryKey({ columns: [t.roleId, t.permissionId] })]
)

export const userToRoles = pgTable(
    'users_to_roles',
    {
        userId: uuid('user_id')
            .notNull()
            .references(() => users.id, { onDelete: 'cascade' }),
        roleId: uuid('role_id')
            .notNull()
            .references(() => roles.id, { onDelete: 'cascade' })
    },
    t => [primaryKey({ columns: [t.userId, t.roleId] })]
)
