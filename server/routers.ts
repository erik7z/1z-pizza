import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { searchPizzaRestaurants, getPlaceDetails } from "./googlePlaces";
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
        
        // First, try to get restaurants from database
        let restaurants = await db.getRestaurantsNearLocation(
          latitude,
          longitude,
          radiusKm,
          limit
        );

        // If no restaurants in database, fetch from Google Places API
        if (restaurants.length === 0) {
          const placesData = await searchPizzaRestaurants({
            latitude,
            longitude,
            radiusMeters: radiusKm * 1000,
            maxResultCount: limit,
          });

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
          restaurants = await db.getRestaurantsNearLocation(
            latitude,
            longitude,
            radiusKm,
            limit
          );
        }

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
  }),
});

export type AppRouter = typeof appRouter;
