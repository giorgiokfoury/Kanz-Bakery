import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ratingsTable, menuItemsTable } from "@workspace/db";
import { eq, avg, count } from "drizzle-orm";
import { z } from "zod";

const router: IRouter = Router();

const createRatingSchema = z.object({
  menuItemId: z.number().int().positive(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(500).optional(),
  customerName: z.string().max(255).optional(),
});

// POST /api/ratings
router.post("/ratings", async (req, res) => {
  try {
    const parsed = createRatingSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input", details: parsed.error.issues });
    }

    const { menuItemId, rating, comment, customerName } = parsed.data;

    // verify item exists
    const [item] = await db
      .select({ id: menuItemsTable.id })
      .from(menuItemsTable)
      .where(eq(menuItemsTable.id, menuItemId));
    if (!item) return res.status(404).json({ error: "Menu item not found" });

    const [newRating] = await db
      .insert(ratingsTable)
      .values({ menuItemId, rating, comment, customerName: customerName || "Anonymous" })
      .returning();

    // return updated avg
    const [{ avgRating, ratingCount }] = await db
      .select({ avgRating: avg(ratingsTable.rating), ratingCount: count(ratingsTable.id) })
      .from(ratingsTable)
      .where(eq(ratingsTable.menuItemId, menuItemId));

    res.status(201).json({ rating: newRating, avgRating, ratingCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to submit rating" });
  }
});

// GET /api/ratings/menu/:id
router.get("/ratings/menu/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });

    const ratings = await db
      .select()
      .from(ratingsTable)
      .where(eq(ratingsTable.menuItemId, id))
      .orderBy(ratingsTable.createdAt);

    const [{ avgRating, ratingCount }] = await db
      .select({ avgRating: avg(ratingsTable.rating), ratingCount: count(ratingsTable.id) })
      .from(ratingsTable)
      .where(eq(ratingsTable.menuItemId, id));

    res.json({ ratings, avgRating, ratingCount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch ratings" });
  }
});

export default router;
