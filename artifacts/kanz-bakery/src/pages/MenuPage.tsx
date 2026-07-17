import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchMenu, fetchMenuItem, type MenuItem } from "@/lib/api";
import MenuCard from "@/components/MenuCard";
import RatingModal from "@/components/RatingModal";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { getImageForItem } from "@/lib/images";
import StarRating from "@/components/StarRating";
import { useCart } from "@/hooks/useCart";
import { toast } from "sonner";

export default function MenuPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc" | "rating">("featured");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ["menu"],
    queryFn: fetchMenu,
  });

  const { data: itemDetails, isLoading: isLoadingDetails } = useQuery({
    queryKey: ["menuItem", selectedItem?.id],
    queryFn: () => fetchMenuItem(selectedItem!.id),
    enabled: !!selectedItem,
  });

  const { addItem } = useCart();

  const categories = useMemo(() => {
    if (!data?.items) return ["All"];
    const cats = Array.from(new Set(data.items.map((item) => item.category)));
    return ["All", ...cats.sort()];
  }, [data?.items]);

  const filteredAndSortedItems = useMemo(() => {
    if (!data?.items) return [];

    let filtered = data.items;

    // Filter by category
    if (selectedCategory !== "All") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }

    // Filter by search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    // Sort
    const sorted = [...filtered];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case "price-desc":
        sorted.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case "rating":
        sorted.sort((a, b) => {
          const ratingA = a.avgRating ? parseFloat(a.avgRating) : 0;
          const ratingB = b.avgRating ? parseFloat(b.avgRating) : 0;
          return ratingB - ratingA;
        });
        break;
      default:
        // featured - keep original order
        break;
    }

    return sorted;
  }, [data?.items, selectedCategory, searchQuery, sortBy]);

  const handleAddToCart = () => {
    if (selectedItem) {
      addItem(selectedItem);
      toast.success(`${selectedItem.name} added to cart`);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary/5 via-secondary/30 to-accent/5 py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4 text-center">
            Our Menu
          </h1>
          <p className="text-muted-foreground text-lg text-center max-w-2xl mx-auto">
            Discover our full selection of artisan breads, pastries, cakes, and more
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-40 bg-background border-b border-border py-6 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                data-testid="input-search-menu"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 font-ui"
              data-testid="select-sort"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Category Chips */}
          <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full font-ui text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                data-testid={`button-category-${category.toLowerCase()}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-12 scroll-mt-40">
        <div className="container mx-auto px-4 lg:px-8">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden shadow-sm">
                  <div className="skeleton h-56 w-full" />
                  <div className="p-5 space-y-3">
                    <div className="skeleton h-6 w-3/4" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-4 w-2/3" />
                    <div className="skeleton h-10 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredAndSortedItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-muted rounded-full mb-6">
                <Search className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                No items found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search or filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                }}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-colors"
                data-testid="button-clear-filters"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredAndSortedItems.map((item) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  onViewDetails={setSelectedItem}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Item Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          {selectedItem && (
            <>
              <div className="relative h-80 -mt-6 -mx-6 mb-6 overflow-hidden bg-muted">
                <img
                  src={getImageForItem(selectedItem.name, selectedItem.category)}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                  }}
                />
              </div>

              <DialogHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <DialogTitle className="font-serif text-3xl mb-2">
                      {selectedItem.name}
                    </DialogTitle>
                    <div className="inline-block px-3 py-1 bg-secondary text-secondary-foreground text-xs font-ui font-medium rounded-full mb-3">
                      {selectedItem.category}
                    </div>
                  </div>
                  <span className="font-serif text-3xl font-bold text-primary">
                    ${parseFloat(selectedItem.price).toFixed(2)}
                  </span>
                </div>
              </DialogHeader>

              {selectedItem.description && (
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {selectedItem.description}
                </p>
              )}

              <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                <div>
                  {itemDetails?.item && (
                    <StarRating
                      rating={itemDetails.item.avgRating ? parseFloat(itemDetails.item.avgRating) : 0}
                      showCount
                      count={itemDetails.item.ratingCount}
                      size="md"
                    />
                  )}
                </div>
                <button
                  onClick={() => setIsRatingModalOpen(true)}
                  className="text-primary font-ui font-medium hover:underline"
                  data-testid="button-rate-item"
                >
                  Rate This Item
                </button>
              </div>

              {/* Reviews */}
              {isLoadingDetails ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="skeleton h-20 w-full" />
                  ))}
                </div>
              ) : itemDetails?.ratings && itemDetails.ratings.length > 0 ? (
                <div className="space-y-4 mb-6">
                  <h3 className="font-serif text-xl font-semibold">Customer Reviews</h3>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {itemDetails.ratings.map((rating) => (
                      <div key={rating.id} className="p-4 bg-secondary/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <StarRating rating={rating.rating} />
                          <span className="text-xs text-muted-foreground">
                            {rating.customerName || "Anonymous"}
                          </span>
                        </div>
                        {rating.comment && (
                          <p className="text-sm text-muted-foreground">{rating.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              <button
                onClick={handleAddToCart}
                disabled={selectedItem.isAvailable === false}
                className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-ui font-semibold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-add-to-cart-modal"
              >
                {selectedItem.isAvailable === false ? "Sold Out" : "Add to Cart"}
              </button>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Rating Modal */}
      {selectedItem && (
        <RatingModal
          isOpen={isRatingModalOpen}
          onClose={() => setIsRatingModalOpen(false)}
          menuItemId={selectedItem.id}
          menuItemName={selectedItem.name}
        />
      )}
    </div>
  );
}
