import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, Award, Heart, Leaf, Clock } from "lucide-react";
import Hero from "@/components/Hero";
import MenuCard from "@/components/MenuCard";
import { fetchMenu } from "@/lib/api";

function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {[
                { emoji: "👨‍🍳", bg: "from-amber-100 to-amber-200", label: "Master Bakers" },
                { emoji: "🌾", bg: "from-stone-100 to-stone-200", label: "Natural Ingredients" },
                { emoji: "🔥", bg: "from-red-50 to-orange-100", label: "Stone Oven Baked" },
                { emoji: "🎂", bg: "from-amber-50 to-yellow-100", label: "Custom Creations" },
              ].map(({ emoji, bg, label }) => (
                <div
                  key={label}
                  className={`bg-gradient-to-br ${bg} rounded-2xl p-8 flex flex-col items-center gap-3 text-center`}
                >
                  <span className="text-5xl">{emoji}</span>
                  <span className="text-sm font-medium text-stone-700">{label}</span>
                </div>
              ))}
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-amber-500 text-white rounded-2xl px-5 py-3 shadow-lg">
              <p className="font-serif font-bold text-2xl">15+</p>
              <p className="text-xs text-amber-100">Years of Craft</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <span className="text-amber-600 font-medium text-sm tracking-widest uppercase">
              Our Story
            </span>
            <h2 className="font-serif font-bold text-4xl lg:text-5xl text-stone-800 mt-3 mb-6 leading-tight">
              Baked with<br />
              <span className="text-amber-600">Passion & Purpose</span>
            </h2>
            <p className="text-stone-600 leading-relaxed mb-5">
              Kanz Bakery was born in 2009 from a simple belief: that bread, pastries, and cakes
              should be made the way they always were — by hand, with time, and with real ingredients.
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              Every morning before sunrise, our bakers begin their craft. From slow-fermented
              sourdoughs to delicate macarons, each item is a labor of love. We source only the
              finest local and imported ingredients, because we believe great baking starts with
              great materials.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Award, label: "Award Winning", sub: "Best Bakery 2023" },
                { icon: Heart, label: "Family Owned", sub: "Since 2009" },
                { icon: Leaf, label: "Natural Only", sub: "No preservatives" },
                { icon: Clock, label: "Fresh Daily", sub: "Baked every morning" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-amber-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-4 h-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-stone-800">{label}</p>
                    <p className="text-xs text-stone-400">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/menu"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3.5 rounded-xl transition-colors shadow-sm"
            >
              Explore Our Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedMenu() {
  const { data, isLoading } = useQuery({
    queryKey: ["menu"],
    queryFn: fetchMenu,
  });

  const featured = data?.items.slice(0, 3) ?? [];

  return (
    <section className="py-20 bg-amber-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-600 font-medium text-sm tracking-widest uppercase">
            What We Bake
          </span>
          <h2 className="font-serif font-bold text-4xl text-stone-800 mt-3 mb-4">
            Today's Favourites
          </h2>
          <p className="text-stone-500 max-w-lg mx-auto">
            A taste of what awaits you. Every item freshly made this morning.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl h-72 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-200"
          >
            View Full Menu
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function CateringCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-amber-800 to-stone-900 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: "28px 28px",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-amber-400 font-medium text-sm tracking-widest uppercase">
              Catering & Bulk Orders
            </span>
            <h2 className="font-serif font-bold text-4xl lg:text-5xl text-white mt-3 mb-6 leading-tight">
              Feeding a Crowd?<br />
              <span className="text-amber-400">We've Got You.</span>
            </h2>
            <p className="text-amber-100/70 leading-relaxed mb-8">
              From corporate breakfasts to wedding receptions, our catering service brings
              artisan quality to every scale. Let us handle the baking while you focus on
              your event.
            </p>
            <Link
              href="/order"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold px-8 py-4 rounded-xl transition-colors shadow-lg"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { emoji: "🎊", title: "Weddings", desc: "Custom wedding cakes and reception spreads" },
              { emoji: "🏢", title: "Corporate", desc: "Daily bread deliveries and breakfast boxes" },
              { emoji: "🎂", title: "Birthdays", desc: "Custom cakes for every age and taste" },
              { emoji: "🎉", title: "Events", desc: "Pastry platters, dessert tables, and more" },
            ].map(({ emoji, title, desc }) => (
              <div
                key={title}
                className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:bg-white/15 transition-colors"
              >
                <span className="text-3xl mb-3 block">{emoji}</span>
                <h4 className="font-serif font-semibold text-white text-sm mb-1">{title}</h4>
                <p className="text-xs text-amber-100/60 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      name: "Sarah M.",
      text: "Kanz Bakery made our wedding cake — it was absolutely stunning and tasted even better. Our guests couldn't stop raving about it!",
      role: "Wedding Client",
      stars: 5,
    },
    {
      name: "James L.",
      text: "We order their sourdough every week for our restaurant. Consistent quality, amazing crust, and always on time. Couldn't recommend more.",
      role: "Restaurant Owner",
      stars: 5,
    },
    {
      name: "Priya K.",
      text: "The croissants here are the closest thing to Paris I've found in the city. Flaky, buttery perfection every single time.",
      role: "Regular Customer",
      stars: 5,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-600 font-medium text-sm tracking-widest uppercase">
            Customer Love
          </span>
          <h2 className="font-serif font-bold text-4xl text-stone-800 mt-3">
            What Our Regulars Say
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ name, text, role, stars }) => (
            <div
              key={name}
              className="bg-amber-50 rounded-2xl p-6 border border-amber-100"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: stars }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-stone-600 text-sm leading-relaxed mb-5 italic">"{text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-amber-200 rounded-full flex items-center justify-center font-serif font-bold text-amber-800 text-sm">
                  {name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-stone-800">{name}</p>
                  <p className="text-xs text-stone-400">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <FeaturedMenu />
      <Testimonials />
      <CateringCTA />
    </>
  );
}
