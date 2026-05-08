import { Hono } from "hono";
import { eq, or, and, sql } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";
import { nanoid } from "../utils";

export const messagesRouter = new Hono()
  .use("*", authMiddleware)
  .use("*", requireAuth)
  // Get all messages for current user with users map
  .get("/", async (c) => {
    const user = c.get("user")!;
    const msgs = await db
      .select()
      .from(schema.messages)
      .where(
        or(
          eq(schema.messages.senderId, user.id),
          eq(schema.messages.receiverId, user.id)
        )
      )
      .orderBy(schema.messages.createdAt);

    // Get unique partner IDs
    const partnerIds = new Set<string>();
    msgs.forEach((m) => {
      if (m.senderId !== user.id) partnerIds.add(m.senderId);
      if (m.receiverId !== user.id) partnerIds.add(m.receiverId);
    });

    // Fetch partner user info one by one (avoid IN issues)
    const usersMap: Record<string, { name: string; email: string; id: string }> = {};
    for (const pid of partnerIds) {
      const [u] = await db
        .select({ id: schema.users.id, name: schema.users.name, email: schema.users.email })
        .from(schema.users)
        .where(eq(schema.users.id, pid));
      if (u) usersMap[u.id] = u;
    }

    return c.json({ messages: msgs, users: usersMap }, 200);
  })
  // Get conversation with a specific user
  .get("/:userId", async (c) => {
    const user = c.get("user")!;
    const otherId = c.req.param("userId");
    const msgs = await db
      .select()
      .from(schema.messages)
      .where(
        or(
          and(eq(schema.messages.senderId, user.id), eq(schema.messages.receiverId, otherId)),
          and(eq(schema.messages.senderId, otherId), eq(schema.messages.receiverId, user.id))
        )
      )
      .orderBy(schema.messages.createdAt);

    // Mark as read
    await db
      .update(schema.messages)
      .set({ read: true })
      .where(and(eq(schema.messages.senderId, otherId), eq(schema.messages.receiverId, user.id)));

    const [partner] = await db
      .select({ id: schema.users.id, name: schema.users.name, image: schema.users.image, role: schema.users.role })
      .from(schema.users)
      .where(eq(schema.users.id, otherId));

    return c.json({ messages: msgs, partner: partner ?? null }, 200);
  })
  // Send a message
  .post("/", async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json();
    const [msg] = await db
      .insert(schema.messages)
      .values({
        id: nanoid(),
        senderId: user.id,
        receiverId: body.receiverId,
        content: body.content,
      })
      .returning();
    return c.json({ message: msg }, 201);
  });
