import { useState, useMemo } from "react";
import { Check, Plus, Minus, Calendar, Users, Package, PartyPopper } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchMenu, createOrder, type MenuItem, type OrderItem } from "@/lib/api";
import { useCart } from "@/hooks/useCart";
import { getImageForItem, getCateringImage } from "@/lib/images";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

export default function OrderPage() {
  const [orderType, setOrderType] = useState<"bulk" | "catering">("bulk");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [eventType, setEventType] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [selectedItems, setSelectedItems] = useState<Record<number, number>>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [orderConfirmation, setOrderConfirmation] = useState<{ id: number; items: OrderItem[]; total: number } | null>(null);

  const { items: cartItems, clearCart } = useCart();

  const { data, isLoading } = useQuery({
    queryKey: ["menu"],
    queryFn: fetchMenu,
  });

  // Pre-populate from cart
  useMemo(() => {
    if (cartItems.length > 0 && Object.keys(selectedItems).length === 0) {
      const initial: Record<number, number> = {};
      cartItems.forEach((item) => {
        initial[item.id] = item.quantity;
      });
      setSelectedItems(initial);
    }
  }, [cartItems]);

  const filteredItems = useMemo(() => {
    if (!data?.items) return [];
    if (!searchQuery.trim()) return data.items;
    const query = searchQuery.toLowerCase();
    return data.items.filter((item) =>
      item.name.toLowerCase().includes(query) || item.category.toLowerCase().includes(query)
    );
  }, [data?.items, searchQuery]);

  const orderSummary = useMemo(() => {
    if (!data?.items) return { items: [], total: 0 };
    const items = Object.entries(selectedItems)
      .filter(([_, qty]) => qty > 0)
      .map(([id, quantity]) => {
        const item = data.items.find((i) => i.id === Number(id));
        if (!item) return null;
        return {
          id: item.id,
          name: item.name,
          price: parseFloat(item.price),
          quantity,
        };
      })
      .filter(Boolean) as OrderItem[];

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    return { items, total };
  }, [selectedItems, data?.items]);

  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: (response) => {
      setOrderConfirmation({
        id: response.order.id,
        items: orderSummary.items,
        total: orderSummary.total,
      });
      clearCart();
      setSelectedItems({});
      toast.success("Order placed successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to place order");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (orderSummary.items.length === 0) {
      toast.error("Please select at least one item");
      return;
    }

    if (!customerName.trim() || !customerEmail.trim()) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (orderType === "catering") {
      if (!eventType || !eventDate || !guestCount) {
        toast.error("Please fill in all catering details");
        return;
      }
      if (Number(guestCount) <= 0) {
        toast.error("Guest count must be greater than 0");
        return;
      }
    }

    mutation.mutate({
      orderType,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim() || undefined,
      eventType: orderType === "catering" ? eventType : undefined,
      eventDate: orderType === "catering" ? eventDate : undefined,
      guestCount: orderType === "catering" ? Number(guestCount) : undefined,
      items: orderSummary.items,
      specialNotes: specialNotes.trim() || undefined,
    });
  };

  const updateQuantity = (itemId: number, quantity: number) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: Math.max(0, quantity),
    }));
  };

  if (orderConfirmation) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/30 to-accent/5">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="container mx-auto px-4 max-w-2xl"
        >
          <div className="bg-card rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mb-6"
            >
              <Check className="w-10 h-10 text-primary" />
            </motion.div>
            
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
              Order Confirmed!
            </h1>
            
            <p className="text-muted-foreground text-lg mb-8">
              Thank you for your order. We'll start preparing your items right away.
            </p>

            <div className="bg-secondary/30 rounded-xl p-6 mb-8">
              <div className="text-sm text-muted-foreground mb-2">Order Reference</div>
              <div className="font-ui text-3xl font-bold text-primary" data-testid="text-order-id">
                #{String(orderConfirmation.id).padStart(6, "0")}
              </div>
            </div>

            <div className="border-t border-border pt-6 mb-8">
              <h3 className="font-serif text-xl font-semibold mb-4">Order Summary</h3>
              <div className="space-y-2 text-left">
                {orderConfirmation.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.quantity}x {item.name}
                    </span>
                    <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-2 mt-4 flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary text-xl">${orderConfirmation.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => window.location.href = "/menu"}
              className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-ui font-semibold hover:bg-primary/90 transition-colors"
              data-testid="button-back-to-menu"
            >
              Back to Menu
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src={getCateringImage()}
            alt="Catering"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Place Your Order
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Order in bulk or plan your next event with our catering service
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Order Type Toggle */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex bg-secondary rounded-lg p-1">
              <button
                onClick={() => setOrderType("bulk")}
                className={`px-8 py-3 rounded-lg font-ui font-semibold transition-all ${
                  orderType === "bulk"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-foreground/70 hover:text-foreground"
                }`}
                data-testid="button-order-type-bulk"
              >
                <Package className="w-5 h-5 inline-block mr-2" />
                Bulk Order
              </button>
              <button
                onClick={() => setOrderType("catering")}
                className={`px-8 py-3 rounded-lg font-ui font-semibold transition-all ${
                  orderType === "catering"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-foreground/70 hover:text-foreground"
                }`}
                data-testid="button-order-type-catering"
              >
                <PartyPopper className="w-5 h-5 inline-block mr-2" />
                Catering Event
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Contact Information */}
                <div className="bg-card rounded-xl shadow-sm p-6">
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Contact Information
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="customerName" className="block text-sm font-medium text-foreground mb-2">
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        required
                        className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                        data-testid="input-customer-name"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="customerEmail" className="block text-sm font-medium text-foreground mb-2">
                          Email <span className="text-destructive">*</span>
                        </label>
                        <input
                          id="customerEmail"
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          required
                          className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                          data-testid="input-customer-email"
                        />
                      </div>
                      <div>
                        <label htmlFor="customerPhone" className="block text-sm font-medium text-foreground mb-2">
                          Phone
                        </label>
                        <input
                          id="customerPhone"
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                          data-testid="input-customer-phone"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Catering Details */}
                <AnimatePresence>
                  {orderType === "catering" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-card rounded-xl shadow-sm p-6"
                    >
                      <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                        Event Details
                      </h2>
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="eventType" className="block text-sm font-medium text-foreground mb-2">
                            Event Type <span className="text-destructive">*</span>
                          </label>
                          <select
                            id="eventType"
                            value={eventType}
                            onChange={(e) => setEventType(e.target.value)}
                            required={orderType === "catering"}
                            className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                            data-testid="select-event-type"
                          >
                            <option value="">Select event type</option>
                            <option value="Wedding">Wedding</option>
                            <option value="Corporate">Corporate</option>
                            <option value="Birthday">Birthday</option>
                            <option value="Anniversary">Anniversary</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="eventDate" className="block text-sm font-medium text-foreground mb-2">
                              Event Date <span className="text-destructive">*</span>
                            </label>
                            <input
                              id="eventDate"
                              type="date"
                              value={eventDate}
                              onChange={(e) => setEventDate(e.target.value)}
                              required={orderType === "catering"}
                              min={new Date().toISOString().split("T")[0]}
                              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                              data-testid="input-event-date"
                            />
                          </div>
                          <div>
                            <label htmlFor="guestCount" className="block text-sm font-medium text-foreground mb-2">
                              Guest Count <span className="text-destructive">*</span>
                            </label>
                            <input
                              id="guestCount"
                              type="number"
                              value={guestCount}
                              onChange={(e) => setGuestCount(e.target.value)}
                              required={orderType === "catering"}
                              min="1"
                              className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
                              data-testid="input-guest-count"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Item Selection */}
                <div className="bg-card rounded-xl shadow-sm p-6">
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Select Items
                  </h2>
                  
                  <input
                    type="text"
                    placeholder="Search items..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 mb-4"
                    data-testid="input-search-items"
                  />

                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {isLoading ? (
                      Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="skeleton h-16 w-full" />
                      ))
                    ) : (
                      filteredItems.map((item) => {
                        const quantity = selectedItems[item.id] || 0;
                        return (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 p-3 hover:bg-secondary/30 rounded-lg transition-colors"
                          >
                            <img
                              src={getImageForItem(item.name, item.category)}
                              alt={item.name}
                              className="w-12 h-12 object-cover rounded"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Crect fill='%23e5e5e5' width='48' height='48'/%3E%3Ctext x='50%25' y='50%25' font-size='18' text-anchor='middle' dy='.3em' fill='%23999'%3E${item.name[0]}%3C/text%3E%3C/svg%3E`;
                              }}
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-ui font-semibold text-foreground text-sm truncate">
                                {item.name}
                              </h4>
                              <p className="text-primary font-semibold text-sm">
                                ${parseFloat(item.price).toFixed(2)}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity - 1)}
                                className="p-1.5 hover:bg-background rounded transition-colors"
                                data-testid={`button-decrease-item-${item.id}`}
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="w-10 text-center font-medium" data-testid={`text-item-quantity-${item.id}`}>
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.id, quantity + 1)}
                                className="p-1.5 hover:bg-background rounded transition-colors"
                                data-testid={`button-increase-item-${item.id}`}
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Special Notes */}
                <div className="bg-card rounded-xl shadow-sm p-6">
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Special Requests
                  </h2>
                  <textarea
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    placeholder="Any special instructions or dietary requirements..."
                    rows={4}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                    data-testid="input-special-notes"
                  />
                </div>
              </div>

              {/* Order Summary Sidebar */}
              <div className="lg:col-span-1">
                <div className="bg-card rounded-xl shadow-sm p-6 sticky top-32">
                  <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                    Order Summary
                  </h2>

                  {orderSummary.items.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No items selected
                    </p>
                  ) : (
                    <>
                      <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                        {orderSummary.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-muted-foreground">
                              {item.quantity}x {item.name}
                            </span>
                            <span className="font-semibold">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="border-t border-border pt-4 mb-6">
                        <div className="flex justify-between items-center">
                          <span className="font-ui font-semibold text-foreground">Total</span>
                          <span className="font-serif text-3xl font-bold text-primary" data-testid="text-order-total">
                            ${orderSummary.total.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    disabled={mutation.isPending || orderSummary.items.length === 0}
                    className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-ui font-semibold text-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    data-testid="button-submit-order"
                  >
                    {mutation.isPending ? "Placing Order..." : "Place Order"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
