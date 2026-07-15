const BASE = "/api";

export interface MenuItem {
  id: number;
  name: string;
  category: string;
  description: string | null;
  price: string;
  imageEmoji: string | null;
  isAvailable: boolean | null;
  createdAt: string | null;
  avgRating: string | null;
  ratingCount: number;
}

export interface Rating {
  id: number;
  menuItemId: number;
  rating: number;
  comment: string | null;
  customerName: string | null;
  createdAt: string | null;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: number;
  orderType: "bulk" | "catering";
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  eventDate?: string;
  eventType?: string;
  guestCount?: number;
  items: OrderItem[];
  specialNotes?: string;
  status: string;
  totalPrice: string | null;
  createdAt: string | null;
}

export async function fetchMenu(): Promise<{ items: MenuItem[] }> {
  const res = await fetch(`${BASE}/menu`);
  if (!res.ok) throw new Error("Failed to fetch menu");
  return res.json();
}

export async function fetchMenuItem(
  id: number,
): Promise<{ item: MenuItem & { avgRating: string | null; ratingCount: number }; ratings: Rating[] }> {
  const res = await fetch(`${BASE}/menu/${id}`);
  if (!res.ok) throw new Error("Failed to fetch item");
  return res.json();
}

export async function submitRating(data: {
  menuItemId: number;
  rating: number;
  comment?: string;
  customerName?: string;
}): Promise<{ rating: Rating; avgRating: string | null; ratingCount: number }> {
  const res = await fetch(`${BASE}/ratings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || "Failed to submit rating");
  }
  return res.json();
}

export async function createOrder(data: {
  orderType: "bulk" | "catering";
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  eventDate?: string;
  eventType?: string;
  guestCount?: number;
  items: OrderItem[];
  specialNotes?: string;
}): Promise<{ order: Order }> {
  const res = await fetch(`${BASE}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { error?: string }).error || "Failed to create order");
  }
  return res.json();
}
