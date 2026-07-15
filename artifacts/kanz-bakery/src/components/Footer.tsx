import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🥐</span>
              <div>
                <span className="font-serif font-bold text-xl text-white">Kanz</span>
                <span className="text-amber-400 text-xs block leading-none">BAKERY</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              Crafting artisan baked goods since 2009. Every item is made fresh daily
              with love, tradition, and the finest ingredients.
            </p>
            <div className="flex gap-3 mt-5">
              {["📘", "📸", "🐦"].map((icon, i) => (
                <button
                  key={i}
                  className="w-9 h-9 rounded-full bg-stone-800 hover:bg-amber-600 flex items-center justify-center text-base transition-colors"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { href: "/", label: "Home" },
                { href: "/menu", label: "Menu" },
                { href: "/order", label: "Bulk Orders" },
                { href: "/order", label: "Catering" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-stone-400 hover:text-amber-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3">
              {[
                { icon: MapPin, text: "123 Baker Street, Suite 1\nArtisan Quarter, NY 10001" },
                { icon: Phone, text: "+1 (555) 234-5678" },
                { icon: Mail, text: "hello@kanzbakery.com" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex gap-3 items-start">
                  <Icon className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-stone-400 whitespace-pre-line">{text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-semibold text-white mb-4">Opening Hours</h4>
            <ul className="space-y-2.5">
              {[
                { day: "Mon – Fri", hours: "6:00 AM – 8:00 PM" },
                { day: "Saturday", hours: "6:00 AM – 9:00 PM" },
                { day: "Sunday", hours: "7:00 AM – 6:00 PM" },
              ].map(({ day, hours }) => (
                <li key={day} className="flex gap-2 items-start">
                  <Clock className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-stone-300">{day}</p>
                    <p className="text-xs text-stone-500">{hours}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Kanz Bakery. All rights reserved.
          </p>
          <p className="text-xs text-stone-500">
            Made with ❤️ and a lot of flour
          </p>
        </div>
      </div>
    </footer>
  );
}
