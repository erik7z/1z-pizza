# 1z.pizza User Guide

## Purpose
Discover the best pizza restaurants near you with AI-powered recommendations and real-time data from Google Places.

## Access
Public website - no login required

## Powered by Manus

This website is built with cutting-edge technology including React 19 with TypeScript for a responsive frontend, Express with tRPC for type-safe API communication, and MySQL database for efficient data caching. The backend integrates Google Places API (New) for real-time restaurant data and uses AI-powered natural language processing to generate concise review summaries from actual customer reviews. Deployment runs on auto-scaling infrastructure with global CDN for fast worldwide access.

## Using Your Website

Finding pizza restaurants is simple and instant. Click "Use My Location" to automatically detect your position, or type a city name like "San Francisco" in the search box and click "Find Pizza". The site fetches and displays the top 10 pizza restaurants within 5km from Google Places, each showing real ratings, review counts, price levels, photos, and AI-generated summaries.

Filter results using the smart filter bar. Select a price range from € to €€€€, choose pizza types like Neapolitan or Italian, or toggle filters for "Delivery", "Dine-in", and "Open Now". Results update instantly as you adjust filters.

Each restaurant card shows a photo, star rating, review count, address, and phone number. Click "Order" to find delivery options or visit the restaurant's website. Click "Directions" to open Google Maps with navigation to the location.

## Managing Your Website

Access the Management UI by clicking the icon in the top-right corner. Use the Preview panel to test your live site, the Database panel to view cached restaurant data, and Settings → Secrets to manage your Google Places API key. The Dashboard shows visitor analytics once published.

## Next Steps

Talk to Manus AI anytime to request changes or add features. Ready to deploy? Click Publish in the Management UI to go live with automatic HTTPS and your custom domain!
