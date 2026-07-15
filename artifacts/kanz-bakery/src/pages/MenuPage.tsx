import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import { fetchMenu, type MenuItem } from "@/lib/api";
import MenuCard from "@/components/MenuCard";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Breads", "Pastries", "Cakes", "Cookies", "Beverages"];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useQuery<{ items: MenuItem[] }>({
    queryKey: ["menu"],
    queryFn: fetchMenu,
  });

  const filtered = useMemo(() => {
    if (!data?.items) return [];
    return data.items.filter((item) => {
      const matchesCat =
        activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        search.trim() === "" ||
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [data, activeCategory, search]);

  // Count per category
  const counts = useMemo(() => {
    const map: Record<string, number> = { All: data?.items.length ?? 0 };
    data?.items.forEach((item) => {
      map[item.category] = (map[item.category] || 0) + 1;
    });
    return map;
  }, [data]);

  return (
    <div className="min-h-screen bg-amber-50/30">
      {/* Page header */}
      <div className="bg-gradient-to-br from-amber-800 to-stone-900 pt-28 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">
            Freshly Baked Daily
          </span>
          <h1 className="font-serif font-bold text-5xl text-white mt-3 mb-4">Our Menu</h1>
          <p className="text-amber-100/70 max-w-lg mx-auto">
            Every item handcrafted with premium ingredients. Browse, select, and we'll bake it fresh for you.
          </p>

          {/* Search */}
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search breads, cakes, pastries..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-amber-200/50 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white/20 transition-all backdrop-blur-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Category Tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                activeCategory === cat
                  ? "bg-amber-500 text-white border-amber-500 shadow-sm"
                  : "bg-white text-stone-600 border-stone-200 hover:border-amber-300 hover:text-amber-600",
              )}
            >
              {cat}
              {counts[cat] !== undefined && (
                <span
                  className={cn(
                    "ml-1.5 text-xs",
                    activeCategory === cat ? "text-amber-100" : "text-stone-400",
                  )}
                >
                  ({counts[cat]})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Results info */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-stone-500">
            {isLoading
              ? "Loading..."
              : `${filtered.length} ${filtered.length === 1 ? "item" : "items"}${activeCategory !== "All" ? ` in ${activeCategory}` : ""}`}
          </p>
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            All prices per unit
          </div>
        </div>

        {/* Grid */}
        {isError ? (
          <div className="text-center py-20">
            <span className="text-4xl mb-4 block">😞</span>
            <p className="text-stone-500">Failed to load menu. Please try again.</p>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🔍</span>
            <p className="font-serif text-lg text-stone-600 mb-2">Nothing found</p>
            <p className="text-stone-400 text-sm">
              Try a different category or clear your search.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
              className="mt-4 text-amber-600 text-sm underline underline-offset-2 hover:text-amber-700"
            >
              Show all items
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
