/**
 * Geocoding service to convert city names/addresses to coordinates
 */

const GOOGLE_MAPS_API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const GEOCODING_API_URL = "https://maps.googleapis.com/maps/api/geocode/json";

interface GeocodeResult {
  latitude: number;
  longitude: number;
  formattedAddress: string;
}

export async function geocodeLocation(location: string): Promise<GeocodeResult | null> {
  if (!GOOGLE_MAPS_API_KEY) {
    console.warn("[Geocoding] API key not configured");
    return null;
  }

  try {
    const url = `${GEOCODING_API_URL}?address=${encodeURIComponent(location)}&key=${GOOGLE_MAPS_API_KEY}`;
    const response = await fetch(url);

    if (!response.ok) {
      console.error("[Geocoding] API error:", response.status);
      return null;
    }

    const data = await response.json();

    if (data.status !== "OK" || !data.results || data.results.length === 0) {
      console.error("[Geocoding] No results found for:", location, "Status:", data.status);
      return null;
    }

    const result = data.results[0];
    const { lat, lng } = result.geometry.location;

    return {
      latitude: lat,
      longitude: lng,
      formattedAddress: result.formatted_address,
    };
  } catch (error) {
    console.error("[Geocoding] Failed to geocode location:", error);
    return null;
  }
}
