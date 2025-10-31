import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { searchPizzaRestaurants, getPlaceDetails } from "./googlePlaces";
import { geocodeLocation } from "./geocoding";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  pizza: router({
    /**
     * Geocode a location string to coordinates
     */
    geocode: publicProcedure
      .input(
        z.object({
          location: z.string(),
        })
      )
      .query(async ({ input }) => {
        const result = await geocodeLocation(input.location);
        if (!result) {
          throw new Error("Unable to geocode location");
        }
        return result;
      }),

    /**
     * Search for pizza restaurants near a location
     */
    searchNearby: publicProcedure
      .input(
        z.object({
          latitude: z.number(),
          longitude: z.number(),
          radiusKm: z.number().optional().default(5),
          limit: z.number().optional().default(10),
        })
      )
      .query(async ({ input }) => {
        const { latitude, longitude, radiusKm, limit } = input;
        
        // Always fetch fresh data from Google Places API
        let placesData = await searchPizzaRestaurants({
            latitude,
            longitude,
            radiusMeters: radiusKm * 1000,
            maxResultCount: limit,
        });

        // Fallback to mock data if API returns empty (for testing/demo)
        if (placesData.length === 0 && process.env.NODE_ENV === 'development') {
            console.log('[Pizza Router] Using mock data for demo purposes');
            placesData = [
              {
                externalId: 'mock-1',
                name: 'Tony\'s Pizza Napoletana',
                address: '1570 Stockton St, San Francisco, CA 94133',
                latitude: '37.8006',
                longitude: '-122.4104',
                rating: '4.5',
                reviewCount: 3200,
                priceLevel: 2,
                phone: '+1 415-835-9888',
                website: 'https://tonyspizzanapoletana.com',
                photoUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400',
                isOpenNow: true,
                hasDelivery: true,
                hasDineIn: true,
                aiSummary: null,
                pizzaType: 'Neapolitan',
                deliveryUrl: null,
              },
              {
                externalId: 'mock-2',
                name: 'Golden Boy Pizza',
                address: '542 Green St, San Francisco, CA 94133',
                latitude: '37.7994',
                longitude: '-122.4086',
                rating: '4.3',
                reviewCount: 2100,
                priceLevel: 1,
                phone: '+1 415-982-9738',
                website: 'https://goldenboypizza.com',
                photoUrl: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
                isOpenNow: true,
                hasDelivery: false,
                hasDineIn: true,
                aiSummary: null,
                pizzaType: 'Italian',
                deliveryUrl: null,
              },
              {
                externalId: 'mock-3',
                name: 'Pizzetta 211',
                address: '211 23rd Ave, San Francisco, CA 94121',
                latitude: '37.7833',
                longitude: '-122.4814',
                rating: '4.6',
                reviewCount: 890,
                priceLevel: 2,
                phone: '+1 415-379-9880',
                website: null,
                photoUrl: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
                isOpenNow: false,
                hasDelivery: false,
                hasDineIn: true,
                aiSummary: null,
                pizzaType: 'Neapolitan',
                deliveryUrl: null,
              },
          ];
        }

        // Save to database and generate AI summaries
        for (const placeData of placesData) {
            // Generate AI summary from reviews
            let aiSummary = null;
            try {
              const reviews = await getPlaceDetails(placeData.externalId);
              if (reviews && reviews.length > 0) {
                const reviewTexts = reviews.slice(0, 5).map((r: any) => r.text?.text || "").join("\n\n");
                const summaryResponse = await invokeLLM({
                  messages: [
                    {
                      role: "system",
                      content: "You are a helpful assistant that summarizes restaurant reviews into 2-3 concise sentences highlighting the key points about the food, atmosphere, and service.",
                    },
                    {
                      role: "user",
                      content: `Summarize these pizza restaurant reviews in 2-3 sentences:\n\n${reviewTexts}`,
                    },
                  ],
                });
                const content = summaryResponse.choices[0]?.message?.content;
                aiSummary = typeof content === 'string' ? content : null;
              }
            } catch (error) {
              console.error("[AI Summary] Failed to generate summary:", error);
            }

          await db.upsertRestaurant({
            ...placeData,
            aiSummary,
          });
        }

        // Fetch the saved restaurants from database
        const restaurants = await db.getRestaurantsNearLocation(
          latitude,
          longitude,
          radiusKm,
          limit
        );

        return {
          restaurants,
          location: { latitude, longitude },
        };
      }),

    /**
     * Save a restaurant to user's favorites
     */
    saveRestaurant: protectedProcedure
      .input(
        z.object({
          restaurantId: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        await db.saveRestaurantForUser(ctx.user.id, input.restaurantId);
        return { success: true };
      }),

    /**
     * Remove a restaurant from user's favorites
     */
    removeSavedRestaurant: protectedProcedure
      .input(
        z.object({
          restaurantId: z.number(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        await db.removeSavedRestaurant(ctx.user.id, input.restaurantId);
        return { success: true };
      }),

    /**
     * Get user's saved restaurants
     */
    getSavedRestaurants: protectedProcedure.query(async ({ ctx }) => {
      const restaurants = await db.getSavedRestaurantsForUser(ctx.user.id);
      return { restaurants };
    }),

    /**
     * Get all unique cities from cached restaurants
     */
    getCities: publicProcedure.query(async () => {
      const cities = await db.getUniqueCities();
      return { cities };
    }),
  }),
});

export type AppRouter = typeof appRouter;
