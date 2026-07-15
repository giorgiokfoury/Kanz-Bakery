import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { useCart } from "@/hooks/useCart";
import { cn, formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalItems, totalPrice } =
    useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-amber-100">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-600" />
            <h2 className="font-serif font-semibold text-lg text-stone-800">
              Your Cart
              {totalItems > 0 && (
                <span className="ml-2 text-sm font-sans font-medium text-amber-600">
                  ({totalItems} {totalItems === 1 ? "item" : "items"})
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-amber-50 text-stone-500 hover:text-stone-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center px-8">
              <span className="text-6xl">🛒</span>
              <p className="font-serif text-lg text-stone-600">Your cart is empty</p>
              <p className="text-sm text-stone-400">
                Browse our menu and add something delicious!
              </p>
              <button
                onClick={closeCart}
                className="mt-2 text-sm text-amber-600 underline underline-offset-2 hover:text-amber-700"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-amber-50 px-5 py-2">
              {items.map((item) => (
                <li key={item.id} className="py-4 flex gap-4">
                  <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                    {item.imageEmoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-stone-800 text-sm leading-tight truncate">
                      {item.name}
                    </p>
                    <p className="text-amber-600 font-semibold text-sm mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-amber-50 hover:bg-amber-100 flex items-center justify-center text-stone-600 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-amber-50 hover:bg-amber-100 flex items-center justify-center text-stone-600 transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between flex-shrink-0">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-1.5 text-stone-300 hover:text-red-400 transition-colors rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <p className="text-sm font-semibold text-stone-700">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-amber-100 p-5 space-y-4 bg-amber-50/50">
            <div className="flex items-center justify-between">
              <span className="text-stone-600 font-medium">Subtotal</span>
              <span className="font-serif font-bold text-xl text-stone-800">
                {formatPrice(totalPrice)}
              </span>
            </div>
            <p className="text-xs text-stone-400 text-center">
              Final pricing confirmed on order. Minimums may apply for bulk orders.
            </p>
            <Link
              href="/order"
              onClick={closeCart}
              className="block w-full text-center bg-amber-500 hover:bg-amber-400 text-white font-semibold py-3.5 rounded-xl transition-colors shadow-sm"
            >
              Schedule This Order
            </Link>
            <button
              onClick={closeCart}
              className="block w-full text-center text-stone-500 hover:text-stone-700 text-sm transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
