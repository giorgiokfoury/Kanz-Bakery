import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { z } from "zod";

const router: IRouter = Router();

const orderItemSchema = z.object({
  id: z.number().int().positive(),
  name: z.string(),
  price: z.number(),
  quantity: z.number().int().positive(),
});

const createOrderSchema = z.object({
  orderType: z.enum(["bulk", "catering"]),
  customerName: z.string().min(2).max(255),
  customerEmail: z.string().email().max(255),
  customerPhone: z.string().max(50).optional(),
  eventDate: z.string().optional(), // YYYY-MM-DD
  eventType: z.string().max(255).optional(),
  guestCount: z.number().int().positive().optional(),
  items: z.array(orderItemSchema).min(1),
  specialNotes: z.string().max(1000).optional(),
});

// POST /api/orders
router.post("/orders", async (req, res) => {
  try {
    const parsed = createOrderSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
    }

    const data = parsed.data;
    const totalPrice = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const [order] = await db
      .insert(ordersTable)
      .values({
        orderType: data.orderType,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        eventDate: data.eventDate,
        eventType: data.eventType,
        guestCount: data.guestCount,
        items: data.items,
        specialNotes: data.specialNotes,
        totalPrice: totalPrice.toFixed(2),
      })
      .returning();

    res.status(201).json({ order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// GET /api/orders
router.get("/orders", async (_req, res) => {
  try {
    const orders = await db
      .select()
      .from(ordersTable)
      .orderBy(desc(ordersTable.createdAt))
      .limit(50);
    res.json({ orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});

export default router;
