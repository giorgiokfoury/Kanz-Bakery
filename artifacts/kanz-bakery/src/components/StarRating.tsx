import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  count?: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export default function StarRating({
  rating,
  maxRating = 5,
  size = "sm",
  showCount = false,
  count,
  interactive = false,
  onRatingChange,
}: StarRatingProps) {
  const sizeClasses = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-8 h-8",
  };

  const handleClick = (value: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(value);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {Array.from({ length: maxRating }, (_, i) => {
          const starValue = i + 1;
          const isFilled = starValue <= Math.round(rating);

          return (
            <button
              key={i}
              onClick={() => handleClick(starValue)}
              disabled={!interactive}
              className={`${interactive ? "cursor-pointer hover:scale-110" : "cursor-default"} transition-transform`}
              data-testid={`star-${starValue}`}
              aria-label={`${starValue} star${starValue !== 1 ? "s" : ""}`}
            >
              <Star
                className={`${sizeClasses[size]} ${
                  isFilled
                    ? "fill-primary text-primary"
                    : "fill-none text-muted-foreground/30"
                }`}
              />
            </button>
          );
        })}
      </div>
      {showCount && count !== undefined && (
        <span className="text-sm text-muted-foreground" data-testid="text-rating-count">
          ({count})
        </span>
      )}
    </div>
  );
}
