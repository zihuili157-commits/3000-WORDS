import { pgTable, serial, timestamp, text, integer, jsonb, varchar, uuid, date, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// System table - DO NOT DELETE
export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});

// User learning progress table
export const userProgress = pgTable(
  "user_progress",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    user_id: uuid("user_id").notNull().default(sql`auth.uid()`),
    learned_words: jsonb("learned_words").default([]),
    review_schedule: jsonb("review_schedule").default({}),
    coins: integer("coins").default(0).notNull(),
    experience: integer("experience").default(0).notNull(),
    current_level: integer("current_level").default(1).notNull(),
    next_learn_index: integer("next_learn_index").default(0).notNull(),
    daily_streak: integer("daily_streak").default(0).notNull(),
    last_login_date: date("last_login_date"),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("user_progress_user_id_idx").on(table.user_id),
    index("user_progress_last_login_idx").on(table.last_login_date),
  ]
);

// City exploration progress table
export const cityProgress = pgTable(
  "city_progress",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    user_id: uuid("user_id").notNull().default(sql`auth.uid()`),
    city_name: varchar("city_name", { length: 100 }).notNull(),
    visited_spots: jsonb("visited_spots").default([]),
    completed_dialogues: jsonb("completed_dialogues").default([]),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updated_at: timestamp("updated_at", { withTimezone: true }),
  },
  (table) => [
    index("city_progress_user_id_idx").on(table.user_id),
    index("city_progress_city_name_idx").on(table.city_name),
  ]
);

// Learning history table (daily statistics)
export const learningHistory = pgTable(
  "learning_history",
  {
    id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
    user_id: uuid("user_id").notNull().default(sql`auth.uid()`),
    date: date("date").notNull(),
    words_learned: integer("words_learned").default(0).notNull(),
    words_reviewed: integer("words_reviewed").default(0).notNull(),
    coins_earned: integer("coins_earned").default(0).notNull(),
    created_at: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("learning_history_user_id_idx").on(table.user_id),
    index("learning_history_date_idx").on(table.date),
    index("learning_history_user_date_idx").on(table.user_id, table.date),
  ]
);
