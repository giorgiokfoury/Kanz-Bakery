import { Route, Switch, Router as WouterRouter } from "wouter";
import { CartProvider } from "@/hooks/useCart";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import MenuPage from "@/pages/MenuPage";
import OrderPage from "@/pages/OrderPage";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <span className="text-6xl mb-4 block">🥐</span>
        <h1 className="font-serif text-2xl text-stone-700 mb-2">Page Not Found</h1>
        <a href="/" className="text-amber-600 underline underline-offset-2 text-sm">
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
