import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

export interface Filters {
  priceLevel?: number;
  pizzaType?: string;
  hasDelivery?: boolean;
  hasDineIn?: boolean;
  isOpenNow?: boolean;
}

interface FilterBarProps {
  filters: Filters;
  onFiltersChange: (filters: Filters) => void;
}

export function FilterBar({ filters, onFiltersChange }: FilterBarProps) {
  const hasActiveFilters = Object.values(filters).some((v) => v !== undefined);

  const clearFilters = () => {
    onFiltersChange({});
  };

  const removeFilter = (key: keyof Filters) => {
    const newFilters = { ...filters };
    delete newFilters[key];
    onFiltersChange(newFilters);
  };

  return (
    <div className="space-y-4">
      {/* Filter Controls */}
      <div className="flex flex-wrap gap-3">
        <Select
          value={filters.priceLevel?.toString() || "all"}
          onValueChange={(value) => {
            if (value === "all") {
              removeFilter("priceLevel");
            } else {
              onFiltersChange({ ...filters, priceLevel: parseInt(value) });
            }
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Price Range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Prices</SelectItem>
            <SelectItem value="1">€ - Inexpensive</SelectItem>
            <SelectItem value="2">€€ - Moderate</SelectItem>
            <SelectItem value="3">€€€ - Expensive</SelectItem>
            <SelectItem value="4">€€€€ - Very Expensive</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.pizzaType || "all"}
          onValueChange={(value) => {
            if (value === "all") {
              removeFilter("pizzaType");
            } else {
              onFiltersChange({ ...filters, pizzaType: value });
            }
          }}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Pizza Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="Neapolitan">Neapolitan</SelectItem>
            <SelectItem value="Italian">Italian</SelectItem>
            <SelectItem value="Pizza">Pizza</SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant={filters.hasDelivery ? "default" : "outline"}
          size="sm"
          onClick={() => {
            if (filters.hasDelivery) {
              removeFilter("hasDelivery");
            } else {
              onFiltersChange({ ...filters, hasDelivery: true });
            }
          }}
        >
          Delivery
        </Button>

        <Button
          variant={filters.hasDineIn ? "default" : "outline"}
          size="sm"
          onClick={() => {
            if (filters.hasDineIn) {
              removeFilter("hasDineIn");
            } else {
              onFiltersChange({ ...filters, hasDineIn: true });
            }
          }}
        >
          Dine-in
        </Button>

        <Button
          variant={filters.isOpenNow ? "default" : "outline"}
          size="sm"
          onClick={() => {
            if (filters.isOpenNow) {
              removeFilter("isOpenNow");
            } else {
              onFiltersChange({ ...filters, isOpenNow: true });
            }
          }}
        >
          Open Now
        </Button>

        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear All
          </Button>
        )}
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2">
          {filters.priceLevel && (
            <Badge variant="secondary" className="gap-1">
              {"€".repeat(filters.priceLevel)}
              <button
                onClick={() => removeFilter("priceLevel")}
                className="ml-1 hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.pizzaType && (
            <Badge variant="secondary" className="gap-1">
              {filters.pizzaType}
              <button
                onClick={() => removeFilter("pizzaType")}
                className="ml-1 hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.hasDelivery && (
            <Badge variant="secondary" className="gap-1">
              Delivery
              <button
                onClick={() => removeFilter("hasDelivery")}
                className="ml-1 hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.hasDineIn && (
            <Badge variant="secondary" className="gap-1">
              Dine-in
              <button
                onClick={() => removeFilter("hasDineIn")}
                className="ml-1 hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {filters.isOpenNow && (
            <Badge variant="secondary" className="gap-1">
              Open Now
              <button
                onClick={() => removeFilter("isOpenNow")}
                className="ml-1 hover:text-foreground"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
