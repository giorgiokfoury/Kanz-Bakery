import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { menuItemsTable, ratingsTable } from "@workspace/db";
import { eq, avg, count, sql } from "drizzle-orm";

const router: IRouter = Router();

// GET /api/menu — all items with avg rating
router.get("/menu", async (_req, res) => {
  try {
    const items = await db
      .select({
        id: menuItemsTable.id,
        name: menuItemsTable.name,
        category: menuItemsTable.category,
        description: menuItemsTable.description,
        price: menuItemsTable.price,
        imageEmoji: menuItemsTable.imageEmoji,
        isAvailable: menuItemsTable.isAvailable,
        createdAt: menuItemsTable.createdAt,
        avgRating: avg(ratingsTable.rating),
        ratingCount: count(ratingsTable.id),
      })
      .from(menuItemsTable)
      .leftJoin(ratingsTable, eq(menuItemsTable.id, ratingsTable.menuItemId))
      .where(eq(menuItemsTable.isAvailable, true))
      .groupBy(menuItemsTable.id)
      .orderBy(menuItemsTable.category, menuItemsTable.name);

    res.json({ items });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch menu" });
  }
});

// GET /api/menu/:id
router.get("/menu/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });

    const [item] = await db
      .select()
      .from(menuItemsTable)
      .where(eq(menuItemsTable.id, id));

    if (!item) return res.status(404).json({ error: "Item not found" });

    const [{ avgRating, ratingCount }] = await db
      .select({
        avgRating: avg(ratingsTable.rating),
        ratingCount: count(ratingsTable.id),
      })
      .from(ratingsTable)
      .where(eq(ratingsTable.menuItemId, id));

    const recentRatings = await db
      .select()
      .from(ratingsTable)
      .where(eq(ratingsTable.menuItemId, id))
      .orderBy(sql`${ratingsTable.createdAt} DESC`)
      .limit(5);

    res.json({ item: { ...item, avgRating, ratingCount }, ratings: recentRatings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch item" });
  }
});

export default router;
