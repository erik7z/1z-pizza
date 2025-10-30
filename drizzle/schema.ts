import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Restaurants table for caching pizza restaurant data
 */
export const restaurants = mysqlTable("restaurants", {
  id: int("id").autoincrement().primaryKey(),
  /** External API identifier (e.g., Google Place ID) */
  externalId: varchar("externalId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  address: text("address").notNull(),
  /** Latitude coordinate */
  latitude: varchar("latitude", { length: 50 }).notNull(),
  /** Longitude coordinate */
  longitude: varchar("longitude", { length: 50 }).notNull(),
  /** Average rating (1-5) */
  rating: varchar("rating", { length: 10 }),
  /** Total number of reviews */
  reviewCount: int("reviewCount"),
  /** Price level (1-4, where 1 is cheapest) */
  priceLevel: int("priceLevel"),
  /** Pizza type: Neapolitan, Italian, Fast Food, etc. */
  pizzaType: varchar("pizzaType", { length: 100 }),
  /** Phone number */
  phone: varchar("phone", { length: 50 }),
  /** Website URL */
  website: text("website"),
  /** Photo URL */
  photoUrl: text("photoUrl"),
  /** AI-generated summary of reviews */
  aiSummary: text("aiSummary"),
  /** Whether restaurant offers delivery */
  hasDelivery: boolean("hasDelivery").default(false),
  /** Whether restaurant offers dine-in */
  hasDineIn: boolean("hasDineIn").default(true),
  /** Whether restaurant is currently open */
  isOpenNow: boolean("isOpenNow"),
  /** Delivery service URL (e.g., DoorDash, UberEats) */
  deliveryUrl: text("deliveryUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Restaurant = typeof restaurants.$inferSelect;
export type InsertRestaurant = typeof restaurants.$inferInsert;

/**
 * User saved restaurants (favorites)
 */
export const savedRestaurants = mysqlTable("savedRestaurants", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  restaurantId: int("restaurantId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SavedRestaurant = typeof savedRestaurants.$inferSelect;
export type InsertSavedRestaurant = typeof savedRestaurants.$inferInsert;