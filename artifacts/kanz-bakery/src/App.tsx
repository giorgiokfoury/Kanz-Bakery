import { Route, Switch, Router as WouterRouter } from "wouter";
import { CartProvider } from "@/hooks/useCart";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import MenuPage from "@/pages/MenuPage";
import OrderPage from "@/pages/OrderPage";
import { Croissant } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/30 to-accent/5">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-6">
          <Croissant className="w-12 h-12 text-primary" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-foreground mb-3">Page Not Found</h1>
        <p className="text-muted-foreground mb-6">This page seems to have been eaten.</p>
        <a
          href="/"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-colors"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <CartProvider>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <Switch>
              <Route path="/" component={HomePage} />
              <Route path="/menu" component={MenuPage} />
              <Route path="/order" component={OrderPage} />
              <Route component={NotFound} />
            </Switch>
          </main>
          <Footer />
          <CartDrawer />
        </div>
      </CartProvider>
    </WouterRouter>
  );
}
