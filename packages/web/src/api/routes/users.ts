import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";

export const usersRouter = new Hono()
  .use("*", authMiddleware)
  .patch("/me", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json();
    const update: Record<string, unknown> = {};
    if (body.name) update.name = body.name;
    if (Object.keys(update).length === 0) return c.json({ error: "Nothing to update" }, 400);
    const [updated] = await db
      .update(schema.users)
      .set(update)
      .where(eq(schema.users.id, user.id))
      .returning();
    return c.json({ user: updated }, 200);
  });
