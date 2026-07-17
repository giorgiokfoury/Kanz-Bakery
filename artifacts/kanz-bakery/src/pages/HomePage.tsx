import { Link } from "wouter";
import { ArrowRight, Clock, Award, Users, Heart, ChefHat, Leaf, Shield } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchMenu, type MenuItem } from "@/lib/api";
import { getHeroImage, getBakerImage, getCateringImage, CATEGORY_IMAGES, getImageForItem } from "@/lib/images";
import { useCart } from "@/hooks/useCart";
import StarRating from "@/components/StarRating";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function HomePage() {
  const { data, isLoading } = useQuery({
    queryKey: ["menu"],
    queryFn: fetchMenu,
  });

  const { addItem } = useCart();

  const featuredItems = data?.items
    ?.slice()
    .sort((a, b) => {
      const ratingA = a.avgRating ? parseFloat(a.avgRating) : 0;
      const ratingB = b.avgRating ? parseFloat(b.avgRating) : 0;
      return ratingB - ratingA;
    })
    .slice(0, 6) || [];

  const handleAddToCart = (item: MenuItem) => {
    addItem(item);
    toast.success(`${item.name} added to cart`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[100dvh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={getHeroImage()}
            alt="Artisan bakery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            Baked With Passion.<br />
            Crafted to Be Remembered.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto"
          >
            Artisan patisserie creating exceptional breads, pastries, and cakes from heirloom recipes since 2009
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/menu"
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-ui font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105 inline-flex items-center justify-center gap-2"
              data-testid="button-hero-menu"
            >
              Explore Menu
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/order"
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-lg font-ui font-semibold text-lg hover:bg-white/20 transition-all inline-flex items-center justify-center gap-2"
              data-testid="button-hero-order"
            >
              Order Catering
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-20"
          >
            <div className="text-center">
              <div className="font-serif text-4xl font-bold mb-2">15+</div>
              <div className="text-white/70 text-sm font-ui">Years</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-4xl font-bold mb-2">50+</div>
              <div className="text-white/70 text-sm font-ui">Items</div>
            </div>
            <div className="text-center">
              <div className="font-serif text-4xl font-bold mb-2">10k+</div>
              <div className="text-white/70 text-sm font-ui">Customers</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <img
                src={getBakerImage()}
                alt="Baker kneading dough"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2009, Kanz Bakery began as a small family operation with a single wood-fired oven and a collection of heirloom recipes passed down through generations.
                </p>
                <p>
                  Every morning, our bakers arrive before dawn to begin the slow fermentation process that gives our sourdough its signature tang. Each croissant is folded by hand, each pastry cream whisked to perfection.
                </p>
                <p>
                  We believe that great baking cannot be rushed. It requires patience, precision, and an unwavering commitment to quality ingredients and traditional techniques.
                </p>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 mt-8 text-primary font-ui font-semibold hover:gap-3 transition-all"
                data-testid="link-story-menu"
              >
                Discover Our Menu
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Favorites */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Featured Favorites
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our most beloved creations, crafted fresh daily
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-card rounded-xl overflow-hidden shadow-sm">
                  <div className="skeleton h-56 w-full" />
                  <div className="p-5 space-y-3">
                    <div className="skeleton h-6 w-3/4" />
                    <div className="skeleton h-4 w-full" />
                    <div className="skeleton h-4 w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredItems.map((item, index) => {
                const avgRating = item.avgRating ? parseFloat(item.avgRating) : 0;
                const imageSrc = getImageForItem(item.name, item.category);

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all group"
                  >
                    <div className="relative h-56 overflow-hidden bg-muted">
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                        }}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                        {item.name}
                      </h3>
                      <div className="mb-3">
                        <StarRating rating={avgRating} showCount count={item.ratingCount} />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-2xl font-bold text-primary">
                          ${parseFloat(item.price).toFixed(2)}
                        </span>
                        <button
                          onClick={() => handleAddToCart(item)}
                          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-colors"
                          data-testid={`button-add-featured-${item.id}`}
                        >
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Why Kanz */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Why Kanz Bakery
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: ChefHat,
                title: "Master Bakers",
                description: "Trained in traditional French and Italian techniques",
              },
              {
                icon: Leaf,
                title: "Premium Ingredients",
                description: "Organic flour, European butter, and local produce",
              },
              {
                icon: Heart,
                title: "Made Fresh Daily",
                description: "Everything baked on-site starting at 4 AM",
              },
              {
                icon: Shield,
                title: "Allergen Friendly",
                description: "Gluten-free and vegan options available",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 bg-card rounded-xl shadow-sm hover:shadow-lg transition-shadow"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              Explore by Category
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {Object.entries(CATEGORY_IMAGES).map(([category, imageId]) => (
              <Link
                key={category}
                href={`/menu?category=${category}`}
                className="group relative h-48 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
                data-testid={`link-category-${category.toLowerCase()}`}
              >
                <img
                  src={imageId}
                  alt={category}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex items-end p-4">
                  <h3 className="font-serif text-xl font-bold text-white">
                    {category}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Mitchell",
                text: "The croissants here are absolutely divine. Flaky, buttery perfection that rivals anything I've had in Paris.",
                rating: 5,
              },
              {
                name: "David Chen",
                text: "Their sourdough is the best I've ever tasted. The crust has that perfect crackle and the interior is beautifully chewy.",
                rating: 5,
              },
              {
                name: "Emma Rodriguez",
                text: "Kanz catered our wedding and every single guest raved about the desserts. Absolutely stunning presentation and taste.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-xl shadow-sm"
              >
                <StarRating rating={testimonial.rating} size="md" />
                <p className="text-muted-foreground my-4 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-ui font-semibold text-foreground">
                  {testimonial.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Catering CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={getCateringImage()}
            alt="Catering spread"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">
            Planning an Event?
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, we bring artisan quality to every occasion
          </p>
          <Link
            href="/order"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-ui font-semibold text-lg hover:bg-primary/90 transition-all hover:scale-105"
            data-testid="button-catering-cta"
          >
            Request Catering Quote
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
