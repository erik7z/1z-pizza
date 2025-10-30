import { eq, and, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, restaurants, savedRestaurants, Restaurant, InsertRestaurant } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Upsert restaurant data (insert or update if exists)
 */
export async function upsertRestaurant(restaurant: InsertRestaurant): Promise<Restaurant | undefined> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert restaurant: database not available");
    return undefined;
  }

  try {
    await db.insert(restaurants).values(restaurant).onDuplicateKeyUpdate({
      set: {
        name: restaurant.name,
        address: restaurant.address,
        latitude: restaurant.latitude,
        longitude: restaurant.longitude,
        rating: restaurant.rating,
        reviewCount: restaurant.reviewCount,
        priceLevel: restaurant.priceLevel,
        pizzaType: restaurant.pizzaType,
        phone: restaurant.phone,
        website: restaurant.website,
        photoUrl: restaurant.photoUrl,
        aiSummary: restaurant.aiSummary,
        hasDelivery: restaurant.hasDelivery,
        hasDineIn: restaurant.hasDineIn,
        isOpenNow: restaurant.isOpenNow,
        deliveryUrl: restaurant.deliveryUrl,
        updatedAt: new Date(),
      },
    });

    const result = await db.select().from(restaurants).where(eq(restaurants.externalId, restaurant.externalId)).limit(1);
    return result.length > 0 ? result[0] : undefined;
  } catch (error) {
    console.error("[Database] Failed to upsert restaurant:", error);
    throw error;
  }
}

/**
 * Get restaurants near a location (within radius in km)
 */
export async function getRestaurantsNearLocation(
  latitude: number,
  longitude: number,
  radiusKm: number = 5,
  limit: number = 10
): Promise<Restaurant[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get restaurants: database not available");
    return [];
  }

  try {
    // Calculate distance using Haversine formula
    const results = await db
      .select()
      .from(restaurants)
      .where(
        sql`(
          6371 * acos(
            cos(radians(${latitude})) * 
            cos(radians(CAST(${restaurants.latitude} AS DECIMAL(10,8)))) * 
            cos(radians(CAST(${restaurants.longitude} AS DECIMAL(11,8))) - radians(${longitude})) + 
            sin(radians(${latitude})) * 
            sin(radians(CAST(${restaurants.latitude} AS DECIMAL(10,8))))
          )
        ) <= ${radiusKm}`
      )
      .limit(limit);

    return results;
  } catch (error) {
    console.error("[Database] Failed to get restaurants near location:", error);
    return [];
  }
}

/**
 * Save a restaurant for a user
 */
export async function saveRestaurantForUser(userId: number, restaurantId: number): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot save restaurant: database not available");
    return;
  }

  try {
    await db.insert(savedRestaurants).values({
      userId,
      restaurantId,
    });
  } catch (error) {
    console.error("[Database] Failed to save restaurant:", error);
    throw error;
  }
}

/**
 * Remove a saved restaurant for a user
 */
export async function removeSavedRestaurant(userId: number, restaurantId: number): Promise<void> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot remove saved restaurant: database not available");
    return;
  }

  try {
    await db
      .delete(savedRestaurants)
      .where(and(eq(savedRestaurants.userId, userId), eq(savedRestaurants.restaurantId, restaurantId)));
  } catch (error) {
    console.error("[Database] Failed to remove saved restaurant:", error);
    throw error;
  }
}

/**
 * Get saved restaurants for a user
 */
export async function getSavedRestaurantsForUser(userId: number): Promise<Restaurant[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get saved restaurants: database not available");
    return [];
  }

  try {
    const results = await db
      .select({
        id: restaurants.id,
        externalId: restaurants.externalId,
        name: restaurants.name,
        address: restaurants.address,
        latitude: restaurants.latitude,
        longitude: restaurants.longitude,
        rating: restaurants.rating,
        reviewCount: restaurants.reviewCount,
        priceLevel: restaurants.priceLevel,
        pizzaType: restaurants.pizzaType,
        phone: restaurants.phone,
        website: restaurants.website,
        photoUrl: restaurants.photoUrl,
        aiSummary: restaurants.aiSummary,
        hasDelivery: restaurants.hasDelivery,
        hasDineIn: restaurants.hasDineIn,
        isOpenNow: restaurants.isOpenNow,
        deliveryUrl: restaurants.deliveryUrl,
        createdAt: restaurants.createdAt,
        updatedAt: restaurants.updatedAt,
      })
      .from(savedRestaurants)
      .innerJoin(restaurants, eq(savedRestaurants.restaurantId, restaurants.id))
      .where(eq(savedRestaurants.userId, userId));

    return results;
  } catch (error) {
    console.error("[Database] Failed to get saved restaurants:", error);
    return [];
  }
}
