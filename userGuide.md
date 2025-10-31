# 1z.pizza User Guide

## Purpose
Discover the best pizza restaurants near you with AI-powered recommendations and smart filtering.

## Access
Public website - no login required for browsing restaurants.

## Powered by Manus

This website is built with cutting-edge technology including React 19 with TypeScript for a responsive frontend, Express with tRPC for type-safe API communication, and MySQL database for efficient data caching. The backend integrates Google Places API for real-time restaurant data and uses AI-powered natural language processing to generate concise review summaries. Deployment runs on auto-scaling infrastructure with global CDN for fast worldwide access.

## Using Your Website

Finding pizza restaurants is simple and instant. Click "Use My Location" to automatically detect your position, or type a city or ZIP code in the search box and click "Find Pizza". The site displays up to 10 top-rated pizza restaurants within 5km of your location, each showing ratings, price levels, photos, and AI-generated review summaries.

Filter results using the smart filter bar above the listings. Select a price range from € to €€€€, choose pizza types like Neapolitan or Italian, or toggle filters for "Delivery", "Dine-in", and "Open Now". Active filters appear as badges that you can remove individually or clear all at once.

Each restaurant card includes an "Order" button linking to delivery services or the restaurant's website, plus a "Directions" button opening Google Maps with turn-by-turn navigation to the location. The heart icon saves favorites (requires sign-in).

## Managing Your Website

Access the Management UI by clicking the icon in the top-right corner of the Chatbox. Use the Preview panel to test your live site, the Database panel to view cached restaurant data, and the Settings panel to manage your Google Places API key and other environment variables. The Dashboard shows visitor analytics once published.

## Production Readiness

**Google Places API:** The site currently uses demo data. To fetch real restaurants, enable "Places API (New)" in your Google Cloud Console at https://console.developers.google.com/apis/api/places.googleapis.com and ensure your API key has this service enabled.

## Next Steps

Talk to Manus AI anytime to request changes or add features. Ready to go live? Click Publish in the Management UI to deploy with automatic HTTPS and global CDN.
