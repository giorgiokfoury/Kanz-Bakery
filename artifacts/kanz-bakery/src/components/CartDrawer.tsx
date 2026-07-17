import { useCart } from "@/hooks/useCart";
import { Drawer } from "vaul";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { getImageForItem } from "@/lib/images";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } = useCart();

  return (
    <Drawer.Root open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="fixed bottom-0 right-0 top-0 w-full sm:w-[420px] bg-card z-50 flex flex-col shadow-2xl">
          {/* Header */}
          <div className="p-6 border-b border-border flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">Your Cart</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {items.length === 0 ? "Empty" : `${items.length} item${items.length !== 1 ? "s" : ""}`}
              </p>
            </div>
            <button
              onClick={closeCart}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
              data-testid="button-close-cart"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <ShoppingBag className="w-16 h-16 text-muted-foreground/30 mb-4" />
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  Your basket is empty
                </h3>
                <p className="text-muted-foreground text-sm mb-6">
                  Add some delicious items from our menu
                </p>
                <Link
                  href="/menu"
                  onClick={closeCart}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-colors"
                  data-testid="link-browse-menu"
                >
                  Browse Menu
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => {
                  // Get image from the item's name - we need to pass a category
                  // Since we don't have category in CartItem, we'll use a fallback
                  const imageSrc = getImageForItem(item.name, "Breads");
                  
                  return (
                    <div
                      key={item.id}
                      className="flex gap-4 p-4 bg-secondary/30 rounded-lg"
                      data-testid={`cart-item-${item.id}`}
                    >
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Crect fill='%23e5e5e5' width='64' height='64'/%3E%3Ctext x='50%25' y='50%25' font-size='24' text-anchor='middle' dy='.3em' fill='%23999'%3E${item.name[0]}%3C/text%3E%3C/svg%3E`;
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-ui font-semibold text-foreground text-sm mb-1 truncate">
                          {item.name}
                        </h4>
                        <p className="text-primary font-semibold text-sm">
                          ${item.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 hover:bg-background rounded transition-colors"
                            data-testid={`button-decrease-${item.id}`}
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm font-medium" data-testid={`text-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 hover:bg-background rounded transition-colors"
                            data-testid={`button-increase-${item.id}`}
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors self-start"
                        data-testid={`button-remove-${item.id}`}
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-ui font-semibold text-foreground">Subtotal</span>
                <span className="font-serif text-2xl font-bold text-primary" data-testid="text-total-price">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={closeCart}
                  className="px-4 py-3 border-2 border-border rounded-lg font-ui font-medium hover:bg-secondary transition-colors"
                  data-testid="button-continue-shopping"
                >
                  Continue Shopping
                </button>
                <Link
                  href="/order"
                  onClick={closeCart}
                  className="px-4 py-3 bg-primary text-primary-foreground rounded-lg font-ui font-medium hover:bg-primary/90 transition-colors text-center"
                  data-testid="link-place-order"
                >
                  Place Order
                </Link>
              </div>
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
