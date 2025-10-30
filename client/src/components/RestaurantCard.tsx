import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, MapPin, Phone, Star, ExternalLink } from "lucide-react";
import type { Restaurant } from "../../../drizzle/schema";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onSave?: () => void;
  isSaved?: boolean;
}

export function RestaurantCard({ restaurant, onSave, isSaved }: RestaurantCardProps) {
  const priceSymbols = restaurant.priceLevel ? "€".repeat(restaurant.priceLevel) : "";
  
  const handleDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${restaurant.latitude},${restaurant.longitude}`;
    window.open(url, "_blank");
  };

  const handleOrder = () => {
    if (restaurant.deliveryUrl) {
      window.open(restaurant.deliveryUrl, "_blank");
    } else if (restaurant.website) {
      window.open(restaurant.website, "_blank");
    }
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-secondary/30">
        {restaurant.photoUrl ? (
          <img
            src={restaurant.photoUrl}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-6xl">🍕</span>
          </div>
        )}
        {onSave && (
          <Button
            variant="outline"
            size="icon"
            className="absolute top-3 right-3 bg-background/80 backdrop-blur"
            onClick={onSave}
          >
            <Heart className={`h-4 w-4 ${isSaved ? "fill-primary text-primary" : ""}`} />
          </Button>
        )}
      </div>
      
      <CardContent className="p-4 space-y-3">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-lg leading-tight">{restaurant.name}</h3>
            {restaurant.rating && (
              <div className="flex items-center gap-1 text-sm font-medium shrink-0">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span>{restaurant.rating}</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {priceSymbols && <span>{priceSymbols}</span>}
            {restaurant.pizzaType && (
              <>
                {priceSymbols && <span>•</span>}
                <span>{restaurant.pizzaType}</span>
              </>
            )}
            {restaurant.reviewCount && (
              <>
                <span>•</span>
                <span>{restaurant.reviewCount} reviews</span>
              </>
            )}
          </div>
        </div>

        {restaurant.aiSummary && (
          <p className="text-sm text-muted-foreground line-clamp-2">
            {restaurant.aiSummary}
          </p>
        )}

        <div className="flex items-start gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
          <span className="line-clamp-2">{restaurant.address}</span>
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            variant="default"
            size="sm"
            className="flex-1"
            onClick={handleOrder}
          >
            🍕 Order
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={handleDirections}
          >
            <MapPin className="mr-1 h-4 w-4" />
            Directions
          </Button>
        </div>

        {restaurant.phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground pt-1">
            <Phone className="h-3.5 w-3.5" />
            <span>{restaurant.phone}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
