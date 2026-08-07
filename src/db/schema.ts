import { pgTable, uuid, text, timestamp, jsonb, integer, boolean, index, varchar, doublePrecision, date, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const mediaType = pgEnum('media_type', ['movie', 'series', 'book', 'manga', 'recipe', 'custom']);
export const itemStatus = pgEnum('item_status', ['backlog', 'in_progress', 'completed', 'dropped', 'paused']);
export const creditRole = pgEnum('credit_role', ['director', 'actor', 'writer', 'producer', 'creator']);
export const personSource = pgEnum('person_source', ['external', 'local']);

// 1. Media Items (Core Content)
export const mediaItems = pgTable('media_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  type: mediaType('type').notNull(),
  title: text('title').notNull(),
  originalTitle: text('original_title'),
  releaseYear: integer('release_year'),
  runtime: integer('runtime'), // minutes
  posterPath: text('poster_path'),
  backdropPath: text('backdrop_path'),
  overview: text('overview'),
  genres: text('genres').array(),
  certification: text('certification'),
  
  // JSONB Fields for flexibility
  metadata: jsonb('metadata').$type<Record<string, any>>().default({}),
  externalIds: jsonb('external_ids').$type<Record<string, any>>().default({}),
  palette: jsonb('palette').$type<Record<string, any>>().default({}),
  
  fetchedAt: timestamp('fetched_at'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  typeIdx: index('media_type_idx').on(table.type),
  titleIdx: index('media_title_idx').on(table.title),
}));

// 2. Persons (Actors, Directors, etc.)
export const persons = pgTable('persons', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  profilePath: text('profile_path'),
  bio: text('bio'),
  origin: text('origin'),
  birthDate: date('birth_date'),
  deathDate: date('death_date'),
  source: personSource('source').default('local'),
  externalIds: jsonb('external_ids').$type<Record<string, any>>().default({}),
  createdAt: timestamp('created_at').defaultNow(),
}, (table) => ({
  nameIdx: index('person_name_idx').on(table.name),
}));

// 3. Credits (Junction Table)
export const credits = pgTable('credits', {
  id: uuid('id').primaryKey().defaultRandom(),
  mediaId: uuid('media_id').references(() => mediaItems.id).notNull(),
  personId: uuid('person_id').references(() => persons.id).notNull(),
  role: creditRole('role').notNull(),
  character: text('character'),
  sortOrder: integer('sort_order').default(0),
}, (table) => ({
  mediaIdx: index('credit_media_idx').on(table.mediaId),
  personIdx: index('credit_person_idx').on(table.personId),
}));

// 4. User Items (User Progress & State)
export const userItems = pgTable('user_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  mediaId: uuid('media_id').references(() => mediaItems.id).notNull(),
  status: itemStatus('status').default('backlog'),
  rating: doublePrecision('rating'), // 0.5 to 5.0
  notes: text('notes'),
  favorite: boolean('favorite').default(false),
  startedAt: timestamp('started_at'),
  completedAt: timestamp('completed_at'),
  rewatchCount: integer('rewatch_count').default(0),
  customFields: jsonb('custom_fields').$type<Record<string, any>>().default({}),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
}, (table) => ({
  userMediaIdx: index('user_media_unique_idx').on(table.userId, table.mediaId).unique(),
  userIdx: index('user_items_user_idx').on(table.userId),
}));

// Relations
export const mediaItemsRelations = relations(mediaItems, ({ many }) => ({
  credits: many(credits),
  userItems: many(userItems),
}));

export const personsRelations = relations(persons, ({ many }) => ({
  credits: many(credits),
}));

export const creditsRelations = relations(credits, ({ one }) => ({
  media: one(mediaItems, { fields: [credits.mediaId], references: [mediaItems.id] }),
  person: one(persons, { fields: [credits.personId], references: [persons.id] }),
}));

export const userItemsRelations = relations(userItems, ({ one }) => ({
  media: one(mediaItems, { fields: [userItems.mediaId], references: [mediaItems.id] }),
}));
