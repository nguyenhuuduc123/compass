import {
  boolean,
  date,
  doublePrecision,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core';

// Database schema definitions for Drizzle ORM.
// After changing this file, run `npm run db:generate` and then `npm run db:migrate`.

export const userRoleEnum = pgEnum('user_role', ['user', 'agent', 'admin']);
export const propertyTypeEnum = pgEnum('property_type', [
  'house',
  'condo',
  'townhouse',
  'apartment',
  'land',
  'multi_family',
  'commercial',
]);
export const listingStatusEnum = pgEnum('listing_status', [
  'draft',
  'active',
  'pending',
  'sold',
  'rented',
  'off_market',
]);
export const listingDealTypeEnum = pgEnum('listing_deal_type', ['sale', 'rent']);
export const leadStatusEnum = pgEnum('lead_status', [
  'new',
  'contacted',
  'qualified',
  'closed',
  'archived',
]);

const timestamps = {
  updatedAt: timestamp('updated_at', { mode: 'date' })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
  createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
};

export const usersSchema = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    clerkUserId: varchar('clerk_user_id', { length: 191 }).notNull(),
    role: userRoleEnum('role').default('user').notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    firstName: varchar('first_name', { length: 120 }),
    lastName: varchar('last_name', { length: 120 }),
    phone: varchar('phone', { length: 40 }),
    avatarUrl: text('avatar_url'),
    ...timestamps,
  },
  (table) => [
    uniqueIndex('users_clerk_user_id_idx').on(table.clerkUserId),
    uniqueIndex('users_email_idx').on(table.email),
  ],
);

export const officesSchema = pgTable('offices', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 180 }).notNull(),
  slug: varchar('slug', { length: 220 }).notNull().unique(),
  phone: varchar('phone', { length: 40 }),
  email: varchar('email', { length: 255 }),
  addressLine1: varchar('address_line_1', { length: 255 }),
  addressLine2: varchar('address_line_2', { length: 255 }),
  city: varchar('city', { length: 120 }),
  state: varchar('state', { length: 80 }),
  postalCode: varchar('postal_code', { length: 40 }),
  country: varchar('country', { length: 80 }).default('US').notNull(),
  latitude: doublePrecision('latitude'),
  longitude: doublePrecision('longitude'),
  ...timestamps,
});

export const agentsSchema = pgTable(
  'agents',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id').references(() => usersSchema.id, {
      onDelete: 'set null',
    }),
    officeId: uuid('office_id').references(() => officesSchema.id, {
      onDelete: 'set null',
    }),
    slug: varchar('slug', { length: 220 }).notNull(),
    displayName: varchar('display_name', { length: 180 }).notNull(),
    title: varchar('title', { length: 160 }),
    licenseNumber: varchar('license_number', { length: 80 }),
    bio: text('bio'),
    phone: varchar('phone', { length: 40 }),
    email: varchar('email', { length: 255 }),
    websiteUrl: text('website_url'),
    photoUrl: text('photo_url'),
    socialLinks: jsonb('social_links').$type<Record<string, string>>(),
    isActive: boolean('is_active').default(true).notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex('agents_slug_idx').on(table.slug),
    index('agents_office_id_idx').on(table.officeId),
  ],
);

export const marketsSchema = pgTable('markets', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 180 }).notNull(),
  slug: varchar('slug', { length: 220 }).notNull().unique(),
  state: varchar('state', { length: 80 }),
  country: varchar('country', { length: 80 }).default('US').notNull(),
  description: text('description'),
  coverImageUrl: text('cover_image_url'),
  ...timestamps,
});

export const citiesSchema = pgTable(
  'cities',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    marketId: uuid('market_id').references(() => marketsSchema.id, {
      onDelete: 'set null',
    }),
    name: varchar('name', { length: 180 }).notNull(),
    slug: varchar('slug', { length: 220 }).notNull(),
    state: varchar('state', { length: 80 }),
    country: varchar('country', { length: 80 }).default('US').notNull(),
    description: text('description'),
    coverImageUrl: text('cover_image_url'),
    ...timestamps,
  },
  (table) => [
    uniqueIndex('cities_slug_state_idx').on(table.slug, table.state),
    index('cities_market_id_idx').on(table.marketId),
  ],
);

export const neighborhoodsSchema = pgTable(
  'neighborhoods',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    cityId: uuid('city_id').references(() => citiesSchema.id, {
      onDelete: 'cascade',
    }),
    name: varchar('name', { length: 180 }).notNull(),
    slug: varchar('slug', { length: 220 }).notNull(),
    description: text('description'),
    coverImageUrl: text('cover_image_url'),
    boundary: jsonb('boundary').$type<Record<string, unknown>>(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex('neighborhoods_city_slug_idx').on(table.cityId, table.slug),
    index('neighborhoods_city_id_idx').on(table.cityId),
  ],
);

export const propertiesSchema = pgTable(
  'properties',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    cityId: uuid('city_id').references(() => citiesSchema.id, {
      onDelete: 'set null',
    }),
    neighborhoodId: uuid('neighborhood_id').references(() => neighborhoodsSchema.id, {
      onDelete: 'set null',
    }),
    propertyType: propertyTypeEnum('property_type').notNull(),
    addressLine1: varchar('address_line_1', { length: 255 }).notNull(),
    addressLine2: varchar('address_line_2', { length: 255 }),
    cityName: varchar('city_name', { length: 120 }).notNull(),
    state: varchar('state', { length: 80 }).notNull(),
    postalCode: varchar('postal_code', { length: 40 }),
    country: varchar('country', { length: 80 }).default('US').notNull(),
    latitude: doublePrecision('latitude'),
    longitude: doublePrecision('longitude'),
    bedrooms: numeric('bedrooms', { precision: 4, scale: 1 }),
    bathrooms: numeric('bathrooms', { precision: 4, scale: 1 }),
    livingAreaSqft: integer('living_area_sqft'),
    lotSizeSqft: integer('lot_size_sqft'),
    yearBuilt: integer('year_built'),
    hoaFee: numeric('hoa_fee', { precision: 12, scale: 2 }),
    taxAnnualAmount: numeric('tax_annual_amount', {
      precision: 12,
      scale: 2,
    }),
    features: jsonb('features').$type<string[]>(),
    amenities: jsonb('amenities').$type<string[]>(),
    ...timestamps,
  },
  (table) => [
    index('properties_city_id_idx').on(table.cityId),
    index('properties_neighborhood_id_idx').on(table.neighborhoodId),
    index('properties_location_idx').on(table.latitude, table.longitude),
  ],
);

export const listingsSchema = pgTable(
  'listings',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    propertyId: uuid('property_id')
      .references(() => propertiesSchema.id, { onDelete: 'cascade' })
      .notNull(),
    agentId: uuid('agent_id').references(() => agentsSchema.id, {
      onDelete: 'set null',
    }),
    mlsNumber: varchar('mls_number', { length: 120 }),
    slug: varchar('slug', { length: 260 }).notNull(),
    title: varchar('title', { length: 260 }).notNull(),
    description: text('description'),
    dealType: listingDealTypeEnum('deal_type').notNull(),
    status: listingStatusEnum('status').default('draft').notNull(),
    price: numeric('price', { precision: 14, scale: 2 }).notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    listedAt: timestamp('listed_at', { mode: 'date' }),
    availableFrom: date('available_from', { mode: 'date' }),
    soldAt: timestamp('sold_at', { mode: 'date' }),
    isFeatured: boolean('is_featured').default(false).notNull(),
    isExclusive: boolean('is_exclusive').default(false).notNull(),
    isComingSoon: boolean('is_coming_soon').default(false).notNull(),
    virtualTourUrl: text('virtual_tour_url'),
    source: varchar('source', { length: 80 }).default('manual').notNull(),
    ...timestamps,
  },
  (table) => [
    uniqueIndex('listings_slug_idx').on(table.slug),
    uniqueIndex('listings_mls_number_idx').on(table.mlsNumber),
    index('listings_property_id_idx').on(table.propertyId),
    index('listings_agent_id_idx').on(table.agentId),
    index('listings_search_idx').on(table.status, table.dealType, table.price),
  ],
);

export const listingMediaSchema = pgTable(
  'listing_media',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    listingId: uuid('listing_id')
      .references(() => listingsSchema.id, { onDelete: 'cascade' })
      .notNull(),
    url: text('url').notNull(),
    alt: varchar('alt', { length: 255 }),
    mediaType: varchar('media_type', { length: 40 }).default('image').notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    isCover: boolean('is_cover').default(false).notNull(),
    ...timestamps,
  },
  (table) => [
    index('listing_media_listing_id_idx').on(table.listingId),
    index('listing_media_sort_order_idx').on(table.listingId, table.sortOrder),
  ],
);

export const openHousesSchema = pgTable(
  'open_houses',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    listingId: uuid('listing_id')
      .references(() => listingsSchema.id, { onDelete: 'cascade' })
      .notNull(),
    startsAt: timestamp('starts_at', { mode: 'date' }).notNull(),
    endsAt: timestamp('ends_at', { mode: 'date' }).notNull(),
    timezone: varchar('timezone', { length: 80 }).default('America/New_York'),
    note: text('note'),
    ...timestamps,
  },
  (table) => [
    index('open_houses_listing_id_idx').on(table.listingId),
    index('open_houses_starts_at_idx').on(table.startsAt),
  ],
);

export const savedSearchesSchema = pgTable(
  'saved_searches',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => usersSchema.id, { onDelete: 'cascade' })
      .notNull(),
    name: varchar('name', { length: 180 }).notNull(),
    filters: jsonb('filters').$type<Record<string, unknown>>().notNull(),
    alertsEnabled: boolean('alerts_enabled').default(false).notNull(),
    ...timestamps,
  },
  (table) => [index('saved_searches_user_id_idx').on(table.userId)],
);

export const favoriteListingsSchema = pgTable(
  'favorite_listings',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .references(() => usersSchema.id, { onDelete: 'cascade' })
      .notNull(),
    listingId: uuid('listing_id')
      .references(() => listingsSchema.id, { onDelete: 'cascade' })
      .notNull(),
    createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex('favorite_listings_user_listing_idx').on(table.userId, table.listingId),
    index('favorite_listings_user_id_idx').on(table.userId),
  ],
);

export const listingInquiriesSchema = pgTable(
  'listing_inquiries',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    listingId: uuid('listing_id').references(() => listingsSchema.id, {
      onDelete: 'set null',
    }),
    agentId: uuid('agent_id').references(() => agentsSchema.id, {
      onDelete: 'set null',
    }),
    userId: uuid('user_id').references(() => usersSchema.id, {
      onDelete: 'set null',
    }),
    status: leadStatusEnum('status').default('new').notNull(),
    name: varchar('name', { length: 180 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    phone: varchar('phone', { length: 40 }),
    message: text('message'),
    preferredContactTime: varchar('preferred_contact_time', { length: 120 }),
    ...timestamps,
  },
  (table) => [
    index('listing_inquiries_listing_id_idx').on(table.listingId),
    index('listing_inquiries_agent_id_idx').on(table.agentId),
    index('listing_inquiries_status_idx').on(table.status),
  ],
);

export const counterSchema = pgTable('counter', {
  id: serial('id').primaryKey(),
  count: integer('count').default(0),
  updatedAt: timestamp('updated_at', { mode: 'date' })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
  createdAt: timestamp('created_at', { mode: 'date' }).defaultNow().notNull(),
});
