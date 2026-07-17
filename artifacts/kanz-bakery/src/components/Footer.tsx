import { Link } from "wouter";
import { Clock, Mail, Phone, MapPin } from "lucide-react";
import { SiInstagram, SiFacebook } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex flex-col leading-none mb-4">
              <span className="font-serif text-3xl font-bold">Kanz</span>
              <span className="font-ui text-[0.65rem] tracking-[0.3em] text-background/70 uppercase">
                BAKERY
              </span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed">
              Artisan patisserie crafting exceptional breads, pastries, and cakes from heirloom recipes since 2009.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-primary transition-colors"
                data-testid="link-social-instagram"
                aria-label="Instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/70 hover:text-primary transition-colors"
                data-testid="link-social-facebook"
                aria-label="Facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/menu"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-menu"
                >
                  Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="text-background/70 hover:text-primary transition-colors text-sm"
                  data-testid="link-footer-order"
                >
                  Order & Catering
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Hours</h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-background/50" />
                <div className="text-background/70">
                  <p className="font-medium">Mon–Sat</p>
                  <p>7:00 AM – 8:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 text-background/50" />
                <div className="text-background/70">
                  <p className="font-medium">Sunday</p>
                  <p>8:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-background/50 flex-shrink-0" />
                <span className="text-background/70">
                  123 Artisan Street<br />San Francisco, CA 94102
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-background/50 flex-shrink-0" />
                <a
                  href="tel:+14155551234"
                  className="text-background/70 hover:text-primary transition-colors"
                  data-testid="link-phone"
                >
                  (415) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-background/50 flex-shrink-0" />
                <a
                  href="mailto:hello@kanzbakery.com"
                  className="text-background/70 hover:text-primary transition-colors"
                  data-testid="link-email"
                >
                  hello@kanzbakery.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-background/50 text-sm">
            &copy; {new Date().getFullYear()} Kanz Bakery. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
