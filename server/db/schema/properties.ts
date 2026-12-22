import { sql } from 'drizzle-orm'
import { pgTable, text, uuid, varchar } from 'drizzle-orm/pg-core'
import { states } from './states'

export const properties = pgTable('properties', {
    id: uuid('id').primaryKey().default(sql`uuidv7()`),

    addressLine1: text('billing_address_line_1'),
    addressLine2: text('billing_address_line_2'),
    city: varchar('billing_city', { length: 100 }),
    state: varchar('billing_state', { length: 3 }).references(() => states.code),
    postalCode: varchar('billing_postal_code', { length: 20 }),
    countryCode: varchar('billing_country_code', { length: 2 }),

    billingAddressLine1: text('billing_address_line_1'),
    billingAddressLine2: text('billing_address_line_2'),
    billingCity: varchar('billing_city', { length: 100 }),
    billingState: varchar('billing_state', { length: 3 }).references(() => states.code),
    billingPostalCode: varchar('billing_postal_code', { length: 20 }),
    billingCountryCode: varchar('billing_country_code', { length: 2 })
})
