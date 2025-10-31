# 1z.pizza User Guide

## Purpose
Discover the best pizza restaurants near you instantly using location detection or city search, powered by real-time Google Places data and AI-generated review summaries.

## Access
Public access, no login required

---

## Powered by Modern Technology

**Frontend:** React 19 + TypeScript + Tailwind CSS 4 + shadcn/ui component library  
**Backend:** Node.js + tRPC for type-safe APIs  
**Database:** MySQL with Drizzle ORM  
**APIs:** Google Places API (New) + Google Geocoding API  
**AI:** OpenAI GPT for intelligent review summaries  
**Deployment:** Auto-scaling infrastructure with global CDN

This stack delivers instant location-aware search, real-time restaurant data, and AI-powered insights in a minimal Japanese-inspired design.

---

## Using Your Website

### Find Pizza Restaurants

**By Location Detection:**  
Click "Use My Location" on the homepage → grant browser permission → see the top 10 pizza places within 5km instantly.

**By City Search:**  
Type any city name (like "New York" or "Los Angeles") in the search box → click "Find Pizza" → view restaurants in that city with ratings, photos, and AI summaries.

**Filter Results:**  
Use smart filters to refine by price (€-€€€€), pizza type (Neapolitan, Italian, Fast Food), delivery/dine-in options, or "Open Now" status.

**View Details:**  
Each restaurant card shows a photo, name, rating, review count, address, phone number, and a 2-3 sentence AI-generated summary of customer reviews.

**Take Action:**  
Click "Order" to find delivery options or "Directions" to open Google Maps navigation.

### Explore Cities

Visit the **Cities** page from the top navigation to browse all locations with cached restaurant data, grouped alphabetically by country. Use the search box to quickly filter cities, then click any city card to view its pizza restaurants.

### Learn More

The **About** page explains the 1z ecosystem philosophy and links to sevenz.io to explore other 1z projects like 1z.coffee, 1z.games, and 1z.life.

---

## Managing Your Website

### Update Settings

Go to **Settings → General** in the Management UI to customize your site name and logo (VITE_APP_TITLE and VITE_APP_LOGO).

### Monitor Traffic

Open the **Dashboard** panel to view real-time analytics including unique visitors (UV) and page views (PV) after publishing your site.

### Manage API Keys

Navigate to **Settings → Secrets** to view or update your Google Places API key (GOOGLE_PLACES_API_KEY) and Geocoding API key if needed. Never share these keys publicly.

### View Database

Use the **Database** panel to browse cached restaurant data, view cities, and manage records. Full connection info is in the bottom-left settings (enable SSL for external access).

---

## Next Steps

**Deploy Your Site:**  
Click the **Publish** button in the Management UI header (top-right) to deploy 1z.pizza with auto-scaling and global CDN. Then bind your custom domain in **Settings → Domains**.

**Expand Coverage:**  
Search for pizza in more cities worldwide to build your cached database. Each search adds restaurants and cities to your collection, making the site more valuable over time.

**Customize Design:**  
Edit the color scheme in `client/src/index.css` or adjust the minimal Japanese aesthetic to match your brand while keeping the 1z ecosystem identity.
