import { useState } from "react";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { type MenuItem } from "@/lib/api";
import { formatPrice, formatRating } from "@/lib/utils";
import RatingModal from "./RatingModal";
import StarRating from "./StarRating";
import { cn } from "@/lib/utils";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const { addItem } = useCart();
  const [showRating, setShowRating] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const avgRating = item.avgRating ? parseFloat(item.avgRating) : 0;

  return (
    <>
      <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-amber-50 transition-all duration-200 hover:-translate-y-0.5 flex flex-col">
        {/* Image area */}
        <div className="relative bg-gradient-to-br from-amber-50 to-amber-100 h-40 flex items-center justify-center">
          <span className="text-6xl group-hover:scale-110 transition-transform duration-200">
            {item.imageEmoji || "🍞"}
          </span>
          <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-amber-700 text-xs font-medium px-2.5 py-1 rounded-full">
            {item.category}
          </span>
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-serif font-semibold text-stone-800 text-base leading-tight mb-1">
            {item.name}
          </h3>
          {item.description && (
            <p className="text-xs text-stone-500 leading-relaxed line-clamp-2 mb-3 flex-1">
              {item.description}
            </p>
          )}

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <StarRating value={Math.round(avgRating)} readonly size="sm" />
            <span className="text-xs text-stone-500">
              {item.ratingCount > 0
                ? `${formatRating(item.avgRating)} (${item.ratingCount})`
                : "No ratings yet"}
            </span>
          </div>

          {/* Price + Actions */}
          <div className="flex items-center justify-between gap-2 mt-auto">
            <span className="font-serif font-bold text-lg text-stone-800">
              {formatPrice(item.price)}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowRating(true)}
                className="p-2 rounded-lg border border-stone-200 text-stone-400 hover:text-amber-500 hover:border-amber-300 transition-colors"
                title="Rate this item"
              >
                <Star className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleAdd}
                className={cn(
                  "flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  added
                    ? "bg-green-500 text-white"
                    : "bg-amber-500 hover:bg-amber-400 text-white shadow-sm",
                )}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                {added ? "Added!" : "Add"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showRating && (
        <RatingModal item={item} onClose={() => setShowRating(false)} />
      )}
    </>
  );
}
