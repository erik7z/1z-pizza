import { useState, useEffect, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Pizza, Search, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { RestaurantCard } from "@/components/RestaurantCard";
import { FilterBar, type Filters } from "@/components/FilterBar";
import { toast } from "sonner";
import { Link } from "wouter";

export default function Home() {
  const [location, setLocation] = useState("");
  const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number } | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [filters, setFilters] = useState<Filters>({});

  // Handle search parameter from URL (e.g., from Cities page)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get('search');
    if (searchParam) {
      setLocation(searchParam);
      // Trigger search automatically
      handleSearch(searchParam);
    }
  }, []);

  // Query for nearby restaurants
  const { data, isLoading } = trpc.pizza.searchNearby.useQuery(
    {
      latitude: coordinates?.latitude ?? 0,
      longitude: coordinates?.longitude ?? 0,
      radiusKm: 5,
      limit: 10,
    },
    {
      enabled: !!coordinates,
    }
  );

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoordinates({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLocating(false);
        toast.success("Location detected!");
      },
      (error) => {
        console.error("Error getting location:", error);
        toast.error("Unable to get your location. Please enter manually.");
        setIsLocating(false);
      }
    );
  };

  const [searchLocation, setSearchLocation] = useState<string | null>(null);
  
  // Geocode query
  const geocodeQuery = trpc.pizza.geocode.useQuery(
    { location: searchLocation! },
    {
      enabled: !!searchLocation,
    }
  );

  // Handle geocode results
  useEffect(() => {
    if (geocodeQuery.data) {
      setCoordinates({
        latitude: geocodeQuery.data.latitude,
        longitude: geocodeQuery.data.longitude,
      });
      toast.success(`Found: ${geocodeQuery.data.formattedAddress}`);
      setSearchLocation(null);
      setIsLocating(false);
    }
    if (geocodeQuery.error) {
      console.error("Geocoding error:", geocodeQuery.error);
      toast.error("Unable to find that location. Please try again.");
      setSearchLocation(null);
      setIsLocating(false);
    }
  }, [geocodeQuery.data, geocodeQuery.error]);

  const handleSearch = (searchTerm?: string) => {
    const searchValue = searchTerm || location;
    if (!searchValue.trim()) {
      toast.error("Please enter a city or ZIP code");
      return;
    }
    setIsLocating(true);
    setSearchLocation(searchValue.trim());
  };

  // Apply filters to restaurants
  const filteredRestaurants = useMemo(() => {
    if (!data?.restaurants) return [];
    
    return data.restaurants.filter((restaurant) => {
      if (filters.priceLevel !== undefined && restaurant.priceLevel !== filters.priceLevel) {
        return false;
      }
      if (filters.pizzaType && restaurant.pizzaType !== filters.pizzaType) {
        return false;
      }
      if (filters.hasDelivery && !restaurant.hasDelivery) {
        return false;
      }
      if (filters.hasDineIn && !restaurant.hasDineIn) {
        return false;
      }
      if (filters.isOpenNow && !restaurant.isOpenNow) {
        return false;
      }
      return true;
    });
  }, [data?.restaurants, filters]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Pizza className="h-6 w-6 text-primary" />
            <span className="text-xl font-semibold tracking-tight">1z.pizza</span>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/cities" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Cities
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Best Pizza Near You 🍕
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Find the best pizza around — fast, local, 1z simple.
              </p>
            </div>

            {/* Location Detection */}
            <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
              <div className="relative flex-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Enter city or ZIP code..."
                  className="pl-10 h-12"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSearch();
                    }
                  }}
                />
              </div>
              <Button size="lg" className="h-12 px-8" onClick={() => handleSearch()}>
                <Search className="mr-2 h-5 w-5" />
                Find Pizza
              </Button>
            </div>

            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              onClick={handleUseMyLocation}
              disabled={isLocating}
            >
              {isLocating ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <MapPin className="h-5 w-5" />
              )}
              Use My Location
            </Button>
          </div>
        </div>
      </section>

      {/* Restaurant Listings */}
      <section className="py-12 bg-secondary/30">
        <div className="container">
          {isLoading ? (
            <div className="text-center space-y-4 py-20">
              <Loader2 className="h-16 w-16 mx-auto text-primary animate-spin" />
              <p className="text-lg text-muted-foreground">Finding the best pizza near you...</p>
            </div>
          ) : data?.restaurants && data.restaurants.length > 0 ? (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold">Top Pizza Restaurants</h2>
                <p className="text-muted-foreground mt-2">
                  Found {filteredRestaurants.length} amazing pizza places near you
                </p>
              </div>
              
              <FilterBar filters={filters} onFiltersChange={setFilters} />
              
              {filteredRestaurants.length === 0 ? (
                <div className="text-center space-y-4 py-12">
                  <Pizza className="h-12 w-12 mx-auto text-muted-foreground" />
                  <p className="text-muted-foreground">
                    No restaurants match your filters. Try adjusting your criteria.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredRestaurants.map((restaurant) => (
                    <RestaurantCard
                      key={restaurant.id}
                      restaurant={restaurant}
                      onSave={() => {
                        toast.info("Sign in to save restaurants");
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : coordinates ? (
            <div className="text-center space-y-4 py-20">
              <Pizza className="h-16 w-16 mx-auto text-muted-foreground" />
              <p className="text-lg text-muted-foreground">
                No pizza restaurants found in this area yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="text-center space-y-4 py-20">
              <Pizza className="h-16 w-16 mx-auto text-muted-foreground" />
              <p className="text-lg text-muted-foreground">
                Enter your location to discover the top pizza restaurants nearby
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Pizza className="h-4 w-4" />
              <span>Part of the 1z ecosystem</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="https://sevenz.io" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">sevenz.io</a>
              <Link href="/about" className="hover:text-foreground transition-colors">About</Link>
              <Link href="/cities" className="hover:text-foreground transition-colors">Cities</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
