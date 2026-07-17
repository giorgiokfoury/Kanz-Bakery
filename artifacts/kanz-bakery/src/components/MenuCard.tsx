import { useState } from "react";
import { Heart, Plus, ChefHat } from "lucide-react";
import type { MenuItem } from "@/lib/api";
import { useCart } from "@/hooks/useCart";
import { getImageForItem } from "@/lib/images";
import StarRating from "./StarRating";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface MenuCardProps {
  item: MenuItem;
  onViewDetails: (item: MenuItem) => void;
}

export default function MenuCard({ item, onViewDetails }: MenuCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addItem } = useCart();

  const imageSrc = getImageForItem(item.name, item.category);
  const avgRating = item.avgRating ? parseFloat(item.avgRating) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(item);
    toast.success(`${item.name} added to cart`);
  };

  const handleFavoriteToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group"
      onClick={() => onViewDetails(item)}
      data-testid={`card-menu-item-${item.id}`}
    >
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden bg-muted">
        {!imageError && (
          <img
            src={imageSrc}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={() => setImageError(true)}
          />
        )}
        {imageError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-secondary via-muted to-secondary/60">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <ChefHat className="w-8 h-8 text-primary/50" />
            </div>
            <span className="text-xs text-muted-foreground font-medium tracking-wide">Fresh Daily</span>
          </div>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 bg-background/95 backdrop-blur-sm text-foreground text-xs font-ui font-medium rounded-full">
            {item.category}
          </span>
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteToggle}
          className="absolute top-3 right-3 p-2 bg-background/95 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
          data-testid={`button-favorite-${item.id}`}
          aria-label="Add to favorites"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? "fill-accent text-accent" : "text-foreground/60"
            }`}
          />
        </button>

        {/* Unavailable Overlay */}
        {item.isAvailable === false && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="px-4 py-2 bg-background text-foreground font-ui font-semibold rounded-lg">
              Sold Out
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-serif text-xl font-semibold text-foreground mb-2 line-clamp-1">
          {item.name}
        </h3>
        
        {item.description && (
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {item.description}
          </p>
        )}

        {/* Rating */}
        <div className="mb-4">
          <StarRating
            rating={avgRating}
            showCount
            count={item.ratingCount}
          />
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between">
          <span className="font-serif text-2xl font-bold text-primary">
            ${parseFloat(item.price).toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={item.isAvailable === false}
            className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:gap-3"
            data-testid={`button-add-to-cart-${item.id}`}
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
