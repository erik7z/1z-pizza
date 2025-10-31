import { useState } from "react";
import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Pizza, Search } from "lucide-react";

export default function Cities() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data, isLoading } = trpc.pizza.getCities.useQuery();

  // Filter cities based on search query
  const filteredCities = data?.cities.filter(city =>
    city.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  // Group cities by country
  const citiesByCountry = filteredCities.reduce((acc, city) => {
    if (!acc[city.country]) {
      acc[city.country] = [];
    }
    acc[city.country].push(city);
    return acc;
  }, {} as Record<string, typeof filteredCities>);

  // Sort countries alphabetically
  const sortedCountries = Object.keys(citiesByCountry).sort();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-red-600">
            <Pizza className="w-6 h-6" />
            1z.pizza
          </Link>
          <nav className="flex gap-6">
            <Link href="/about" className="text-gray-600 hover:text-gray-900">
              About
            </Link>
            <Link href="/cities" className="text-red-600 font-medium">
              Cities
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Explore Pizza Cities 🌍</h1>
            <p className="text-gray-600 text-lg">
              Discover pizza restaurants in cities we've already explored
            </p>
          </div>

          {/* Search Box */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search cities or countries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 py-6 text-lg"
              />
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
              <p className="mt-4 text-gray-600">Loading cities...</p>
            </div>
          )}

          {/* Cities List */}
          {!isLoading && sortedCountries.length === 0 && (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 text-lg">
                {searchQuery ? "No cities found matching your search" : "No cities cached yet. Search for pizza to add cities!"}
              </p>
            </div>
          )}

          {!isLoading && sortedCountries.length > 0 && (
            <div className="space-y-12">
              {sortedCountries.map(country => (
                <div key={country}>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                    <MapPin className="w-6 h-6 text-red-600" />
                    {country}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {citiesByCountry[country].map(city => (
                      <Link key={`${city.city}-${city.country}`} href={`/?search=${encodeURIComponent(city.city)}`}>
                        <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                          <CardHeader>
                            <CardTitle className="text-xl">{city.city}</CardTitle>
                            <CardDescription>
                              {city.count} {city.count === 1 ? 'restaurant' : 'restaurants'} cached
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Pizza className="w-4 h-4" />
                              <span>Click to explore pizza places</span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 mt-12">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Pizza className="w-5 h-5 text-red-600" />
            <span>Part of the 1z ecosystem</span>
          </div>
          <div className="flex justify-center gap-6 text-sm">
            <a href="https://sevenz.io" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
              sevenz.io
            </a>
            <span>•</span>
            <Link href="/about" className="hover:text-gray-900">
              About
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
