import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient with bakery warmth */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-amber-800 to-stone-900" />

      {/* Decorative overlay pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Warm light gradient from top */}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-600/20 via-transparent to-stone-900/60" />

      {/* Floating emoji decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { emoji: "🥐", top: "10%", left: "8%", size: "text-5xl", opacity: "opacity-20", rotate: "-12deg" },
          { emoji: "🍞", top: "15%", right: "10%", size: "text-6xl", opacity: "opacity-15", rotate: "8deg" },
          { emoji: "🎂", bottom: "20%", left: "6%", size: "text-5xl", opacity: "opacity-20", rotate: "6deg" },
          { emoji: "🍪", top: "60%", right: "8%", size: "text-4xl", opacity: "opacity-20", rotate: "-8deg" },
          { emoji: "🥖", top: "40%", left: "4%", size: "text-4xl", opacity: "opacity-15", rotate: "15deg" },
          { emoji: "☕", bottom: "30%", right: "12%", size: "text-4xl", opacity: "opacity-20", rotate: "-5deg" },
        ].map((item, i) => (
          <span
            key={i}
            className={`absolute ${item.size} ${item.opacity}`}
            style={{
              top: item.top,
              bottom: item.bottom,
              left: item.left,
              right: item.right,
              transform: `rotate(${item.rotate})`,
            }}
          >
            {item.emoji}
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400/30 rounded-full px-4 py-1.5 mb-6">
          <span className="text-amber-300 text-sm font-medium tracking-wide">
            ✨ Freshly Baked Every Morning
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
          Where Every Bite<br />
          <span className="text-amber-400">Tells a Story</span>
        </h1>

        <p className="text-lg sm:text-xl text-amber-100/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Handcrafted breads, pastries, and cakes made with love and the finest ingredients.
          From your morning croissant to your wedding cake — we bake it all.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-amber-500/30 hover:scale-105"
          >
            Browse Our Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/order"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 backdrop-blur-sm"
          >
            Schedule Catering
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[
            { value: "15+", label: "Years Baking" },
            { value: "50+", label: "Menu Items" },
            { value: "10k+", label: "Happy Customers" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">{value}</div>
              <div className="text-xs sm:text-sm text-amber-200/70 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-bounce">
        <ChevronDown className="w-6 h-6" />
      </div>
    </section>
  );
}
