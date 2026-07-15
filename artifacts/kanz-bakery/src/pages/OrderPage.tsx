import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Minus, Trash2, CheckCircle, Loader2, CalendarDays, Users, Package } from "lucide-react";
import { fetchMenu, createOrder, type MenuItem } from "@/lib/api";
import { useCart } from "@/hooks/useCart";
import { cn, formatPrice } from "@/lib/utils";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function ItemSelector({
  menuItems,
  selected,
  onAdd,
  onRemove,
  onUpdate,
}: {
  menuItems: MenuItem[];
  selected: OrderItem[];
  onAdd: (item: MenuItem) => void;
  onRemove: (id: number) => void;
  onUpdate: (id: number, qty: number) => void;
}) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const categories = ["All", ...Array.from(new Set(menuItems.map((i) => i.category)))];

  const filtered = menuItems.filter((item) => {
    const matchCat = cat === "All" || item.category === cat;
    const matchSearch =
      !search.trim() || item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={cn(
              "px-3 py-1.5 rounded-full text-xs font-medium border transition-colors",
              cat === c
                ? "bg-amber-500 text-white border-amber-500"
                : "bg-white text-stone-600 border-stone-200 hover:border-amber-300",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Search items..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-72 overflow-y-auto pr-1">
        {filtered.map((item) => {
          const inCart = selected.find((s) => s.id === item.id);
          return (
            <div
              key={item.id}
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl border transition-colors",
                inCart
                  ? "border-amber-300 bg-amber-50"
                  : "border-stone-100 bg-white hover:border-amber-200",
              )}
            >
              <span className="text-2xl flex-shrink-0">{item.imageEmoji}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-stone-800 truncate">{item.name}</p>
                <p className="text-xs text-amber-600">{formatPrice(item.price)}</p>
              </div>
              {inCart ? (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() =>
                      inCart.quantity > 1 ? onUpdate(item.id, inCart.quantity - 1) : onRemove(item.id)
                    }
                    className="w-6 h-6 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center text-amber-800"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-sm font-medium w-5 text-center">{inCart.quantity}</span>
                  <button
                    onClick={() => onUpdate(item.id, inCart.quantity + 1)}
                    className="w-6 h-6 rounded-full bg-amber-100 hover:bg-amber-200 flex items-center justify-center text-amber-800"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => onAdd(item)}
                  className="w-7 h-7 rounded-full bg-amber-500 hover:bg-amber-400 flex items-center justify-center text-white flex-shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OrderPage() {
  const [orderType, setOrderType] = useState<"bulk" | "catering">("bulk");
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    eventDate: "",
    eventType: "",
    guestCount: "",
    specialNotes: "",
  });

  const { data: menuData, isLoading: menuLoading } = useQuery({
    queryKey: ["menu"],
    queryFn: fetchMenu,
  });

  const { items: cartItems } = useCart();

  // Pre-populate from cart on first load
  const [cartLoaded, setCartLoaded] = useState(false);
  if (!cartLoaded && cartItems.length > 0 && selectedItems.length === 0) {
    setSelectedItems(
      cartItems.map((i) => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
    );
    setCartLoaded(true);
  }

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: createOrder,
    onSuccess: (data) => {
      setSubmitted(true);
      setOrderId(data.order.id);
    },
  });

  const handleAddItem = (item: MenuItem) => {
    setSelectedItems((prev) => {
      const ex = prev.find((i) => i.id === item.id);
      if (ex) return prev.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
      return [...prev, { id: item.id, name: item.name, price: parseFloat(item.price), quantity: 1 }];
    });
  };

  const handleRemoveItem = (id: number) => setSelectedItems((p) => p.filter((i) => i.id !== id));
  const handleUpdateItem = (id: number, qty: number) =>
    setSelectedItems((p) => p.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));

  const total = selectedItems.reduce((s, i) => s + i.price * i.quantity, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedItems.length === 0) return;
    mutate({
      orderType,
      customerName: form.customerName,
      customerEmail: form.customerEmail,
      customerPhone: form.customerPhone || undefined,
      eventDate: form.eventDate || undefined,
      eventType: form.eventType || undefined,
      guestCount: form.guestCount ? parseInt(form.guestCount) : undefined,
      items: selectedItems,
      specialNotes: form.specialNotes || undefined,
    });
  };

  const inputCls =
    "w-full border border-stone-200 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent bg-white";

  if (submitted) {
    return (
      <div className="min-h-screen bg-amber-50/30 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-5" />
          <h2 className="font-serif font-bold text-2xl text-stone-800 mb-3">
            Order Received! 🎉
          </h2>
          <p className="text-stone-500 mb-2">
            Thank you, <strong>{form.customerName}</strong>!
          </p>
          <p className="text-stone-500 text-sm mb-6">
            Your {orderType} order #{orderId} has been submitted. We'll be in touch at{" "}
            <strong>{form.customerEmail}</strong> within 24 hours to confirm details and pricing.
          </p>
          <div className="bg-amber-50 rounded-2xl p-4 mb-6 text-left">
            <p className="text-sm font-medium text-stone-700 mb-2">Order Summary</p>
            {selectedItems.map((item) => (
              <p key={item.id} className="text-xs text-stone-500 flex justify-between">
                <span>{item.name} × {item.quantity}</span>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </p>
            ))}
            <div className="border-t border-amber-100 mt-2 pt-2 flex justify-between text-sm font-semibold text-stone-700">
              <span>Estimated Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
          <button
            onClick={() => {
              setSubmitted(false);
              setSelectedItems([]);
              setForm({ customerName: "", customerEmail: "", customerPhone: "", eventDate: "", eventType: "", guestCount: "", specialNotes: "" });
            }}
            className="bg-amber-500 hover:bg-amber-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
          >
            Place Another Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/30">
      {/* Header */}
      <div className="bg-gradient-to-br from-amber-800 to-stone-900 pt-28 pb-14 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: "28px 28px",
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">
            Bulk & Catering
          </span>
          <h1 className="font-serif font-bold text-4xl sm:text-5xl text-white mt-3 mb-4">
            Schedule an Order
          </h1>
          <p className="text-amber-100/70 max-w-lg mx-auto">
            Whether it's 50 croissants for Monday morning or a wedding cake for 300 guests —
            tell us what you need and we'll make it happen.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Order Type */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-50">
              <h3 className="font-serif font-semibold text-stone-800 mb-4 flex items-center gap-2">
                <Package className="w-4 h-4 text-amber-600" />
                Order Type
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {(["bulk", "catering"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setOrderType(type)}
                    className={cn(
                      "p-4 rounded-xl border-2 text-left transition-all",
                      orderType === type
                        ? "border-amber-500 bg-amber-50"
                        : "border-stone-100 hover:border-amber-200",
                    )}
                  >
                    <div className="text-2xl mb-2">
                      {type === "bulk" ? "📦" : "🎉"}
                    </div>
                    <p className="font-semibold text-stone-800 text-sm capitalize">{type} Order</p>
                    <p className="text-xs text-stone-400 mt-0.5">
                      {type === "bulk"
                        ? "Large quantity of a single or multiple items"
                        : "Full event catering with custom packages"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-50">
              <h3 className="font-serif font-semibold text-stone-800 mb-4">Your Details</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      placeholder="Jane Smith"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      value={form.customerEmail}
                      onChange={(e) => setForm({ ...form, customerEmail: e.target.value })}
                      placeholder="jane@example.com"
                      className={inputCls}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className={inputCls}
                  />
                </div>
              </div>
            </div>

            {/* Event Details (catering only) */}
            {orderType === "catering" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-50">
                <h3 className="font-serif font-semibold text-stone-800 mb-4 flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-amber-600" />
                  Event Details
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1.5">
                        Event Date <span className="text-red-400">*</span>
                      </label>
                      <input
                        required={orderType === "catering"}
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        min={new Date().toISOString().split("T")[0]}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-700 mb-1.5">
                        Guest Count
                      </label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
                        <input
                          type="number"
                          min={1}
                          value={form.guestCount}
                          onChange={(e) => setForm({ ...form, guestCount: e.target.value })}
                          placeholder="100"
                          className={cn(inputCls, "pl-9")}
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-700 mb-1.5">
                      Event Type
                    </label>
                    <select
                      value={form.eventType}
                      onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                      className={inputCls}
                    >
                      <option value="">Select event type...</option>
                      {["Wedding", "Corporate Event", "Birthday Party", "Baby Shower", "Anniversary", "Graduation", "Holiday Party", "Other"].map(
                        (t) => <option key={t} value={t}>{t}</option>,
                      )}
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Pickup Date (bulk) */}
            {orderType === "bulk" && (
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-50">
                <h3 className="font-serif font-semibold text-stone-800 mb-4 flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 text-amber-600" />
                  Preferred Pickup Date
                </h3>
                <input
                  type="date"
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  min={new Date().toISOString().split("T")[0]}
                  className={inputCls}
                />
                <p className="text-xs text-stone-400 mt-2">
                  We need at least 48 hours notice for bulk orders.
                </p>
              </div>
            )}

            {/* Special Notes */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-50">
              <label className="block text-xs font-medium text-stone-700 mb-1.5">
                Special Instructions / Dietary Requirements
              </label>
              <textarea
                rows={4}
                value={form.specialNotes}
                onChange={(e) => setForm({ ...form, specialNotes: e.target.value })}
                placeholder="Allergies, custom messages, dietary restrictions, delivery instructions..."
                className={cn(inputCls, "resize-none")}
              />
            </div>
          </div>

          {/* Right: Item Selector + Summary */}
          <div className="lg:col-span-2 space-y-5">
            {/* Item Selector */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-50">
              <h3 className="font-serif font-semibold text-stone-800 mb-4">Select Items</h3>
              {menuLoading ? (
                <div className="h-40 flex items-center justify-center text-stone-400 text-sm">
                  Loading menu...
                </div>
              ) : (
                <ItemSelector
                  menuItems={menuData?.items ?? []}
                  selected={selectedItems}
                  onAdd={handleAddItem}
                  onRemove={handleRemoveItem}
                  onUpdate={handleUpdateItem}
                />
              )}
            </div>

            {/* Order Summary */}
            <div className="bg-amber-50 rounded-2xl p-6 border border-amber-100 sticky top-24">
              <h3 className="font-serif font-semibold text-stone-800 mb-4">Order Summary</h3>

              {selectedItems.length === 0 ? (
                <p className="text-sm text-stone-400 text-center py-4">No items selected yet</p>
              ) : (
                <ul className="space-y-2 mb-4">
                  {selectedItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-2 text-sm">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-stone-300 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <span className="flex-1 text-stone-700 truncate">
                        {item.name} × {item.quantity}
                      </span>
                      <span className="text-stone-600 font-medium flex-shrink-0">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {selectedItems.length > 0 && (
                <div className="border-t border-amber-200 pt-3 mb-4">
                  <div className="flex justify-between text-sm font-semibold text-stone-800">
                    <span>Estimated Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                  <p className="text-xs text-stone-400 mt-1">
                    Final pricing confirmed after review.
                  </p>
                </div>
              )}

              {isError && (
                <p className="text-red-500 text-xs mb-3">
                  {error instanceof Error ? error.message : "Failed to submit order"}
                </p>
              )}

              <button
                type="submit"
                disabled={selectedItems.length === 0 || isPending}
                className={cn(
                  "w-full py-3.5 rounded-xl font-semibold text-sm transition-all",
                  selectedItems.length > 0
                    ? "bg-amber-500 hover:bg-amber-400 text-white shadow-sm"
                    : "bg-stone-100 text-stone-400 cursor-not-allowed",
                )}
              >
                {isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </span>
                ) : (
                  "Submit Order Request"
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
