import { Hono } from "hono";
import { eq, and } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";
import { nanoid } from "../utils";

export const applicationsRouter = new Hono()
  .use("*", authMiddleware)
  // Tester applies to app
  .post("/", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json();
    // Check if already applied
    const existing = await db
      .select()
      .from(schema.applications)
      .where(and(eq(schema.applications.appId, body.appId), eq(schema.applications.testerId, user.id)));
    if (existing.length > 0) {
      return c.json({ message: "Already applied" }, 400);
    }
    const [application] = await db
      .insert(schema.applications)
      .values({
        id: nanoid(),
        appId: body.appId,
        testerId: user.id,
        message: body.message ?? null,
        status: "pending",
      })
      .returning();
    return c.json({ application }, 201);
  })
  // Get tester's own applications
  .get("/mine", requireAuth, async (c) => {
    const user = c.get("user")!;
    const myApps = await db
      .select({
        id: schema.applications.id,
        status: schema.applications.status,
        message: schema.applications.message,
        createdAt: schema.applications.createdAt,
        appId: schema.applications.appId,
        appTitle: schema.apps.title,
        appPlatform: schema.apps.platform,
        appReward: schema.apps.reward,
        appTestingDays: schema.apps.testingDays,
        developerName: schema.users.name,
        developerImage: schema.users.image,
      })
      .from(schema.applications)
      .leftJoin(schema.apps, eq(schema.applications.appId, schema.apps.id))
      .leftJoin(schema.users, eq(schema.apps.developerId, schema.users.id))
      .where(eq(schema.applications.testerId, user.id))
      .orderBy(schema.applications.createdAt);
    return c.json({ applications: myApps }, 200);
  })
  // Accept or reject (developer)
  .patch("/:id", requireAuth, async (c) => {
    const id = c.req.param("id");
    const body = await c.req.json();
    const [application] = await db
      .update(schema.applications)
      .set({ status: body.status })
      .where(eq(schema.applications.id, id))
      .returning();
    return c.json({ application }, 200);
  });
