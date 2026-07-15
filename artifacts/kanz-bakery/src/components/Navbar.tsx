import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/order", label: "Order / Catering" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openCart } = useCart();
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-amber-100"
          : "bg-transparent",
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🥐</span>
            <div>
              <span
                className={cn(
                  "font-serif font-bold text-xl transition-colors",
                  scrolled ? "text-amber-900" : "text-white drop-shadow",
                )}
              >
                Kanz
              </span>
              <span
                className={cn(
                  "font-sans text-xs block leading-none transition-colors",
                  scrolled ? "text-amber-600" : "text-amber-200",
                )}
              >
                BAKERY
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-amber-500",
                  scrolled ? "text-stone-700" : "text-white/90 drop-shadow",
                  location === href &&
                    (scrolled ? "text-amber-600 font-semibold" : "text-white font-semibold"),
                )}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Cart + Mobile Menu Btn */}
          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              className={cn(
                "relative p-2 rounded-full transition-colors",
                scrolled
                  ? "text-stone-700 hover:bg-amber-50 hover:text-amber-600"
                  : "text-white hover:bg-white/20",
              )}
              aria-label="Open cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>

            <button
              className={cn(
                "md:hidden p-2 rounded-full transition-colors",
                scrolled
                  ? "text-stone-700 hover:bg-amber-50"
                  : "text-white hover:bg-white/20",
              )}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-16 bg-white border-b border-amber-100 shadow-lg py-4 px-6">
            <div className="flex flex-col gap-4">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "text-stone-700 font-medium py-2 border-b border-stone-100 last:border-0 hover:text-amber-600 transition-colors",
                    location === href && "text-amber-600 font-semibold",
                  )}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
