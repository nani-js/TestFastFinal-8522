import { Hono } from "hono";
import { eq, ne, and } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";
import { nanoid } from "../utils";

export const appsRouter = new Hono()
  .use("*", authMiddleware)
  // List all apps (for testers)
  .get("/", async (c) => {
    const allApps = await db
      .select({
        id: schema.apps.id,
        title: schema.apps.title,
        description: schema.apps.description,
        platform: schema.apps.platform,
        reward: schema.apps.reward,
        testersRequired: schema.apps.testersRequired,
        testingDays: schema.apps.testingDays,
        apkLink: schema.apps.apkLink,
        screenshots: schema.apps.screenshots,
        status: schema.apps.status,
        createdAt: schema.apps.createdAt,
        developerId: schema.apps.developerId,
        developerName: schema.users.name,
        developerImage: schema.users.image,
      })
      .from(schema.apps)
      .leftJoin(schema.users, eq(schema.apps.developerId, schema.users.id))
      .where(eq(schema.apps.status, "active"))
      .orderBy(schema.apps.createdAt);
    return c.json({ apps: allApps }, 200);
  })
  // Get developer's own apps
  .get("/mine", requireAuth, async (c) => {
    const user = c.get("user")!;
    const myApps = await db
      .select()
      .from(schema.apps)
      .where(eq(schema.apps.developerId, user.id))
      .orderBy(schema.apps.createdAt);
    return c.json({ apps: myApps }, 200);
  })
  // Create app
  .post("/", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json();
    const [app] = await db
      .insert(schema.apps)
      .values({
        id: nanoid(),
        developerId: user.id,
        title: body.title,
        description: body.description,
        platform: body.platform ?? "android",
        reward: body.reward ?? 0,
        testersRequired: body.testersRequired ?? 5,
        testingDays: body.testingDays ?? 14,
        apkLink: body.apkLink ?? null,
        screenshots: body.screenshots ? JSON.stringify(body.screenshots) : "[]",
        status: "active",
      })
      .returning();
    return c.json({ app }, 201);
  })
  // Update app
  .patch("/:id", requireAuth, async (c) => {
    const user = c.get("user")!;
    const id = c.req.param("id");
    const body = await c.req.json();
    const [app] = await db
      .update(schema.apps)
      .set({
        title: body.title,
        description: body.description,
        platform: body.platform,
        reward: body.reward,
        testersRequired: body.testersRequired,
        testingDays: body.testingDays,
        apkLink: body.apkLink,
        status: body.status,
      })
      .where(and(eq(schema.apps.id, id), eq(schema.apps.developerId, user.id)))
      .returning();
    return c.json({ app }, 200);
  })
  // Delete app
  .delete("/:id", requireAuth, async (c) => {
    const user = c.get("user")!;
    const id = c.req.param("id");
    await db.delete(schema.apps).where(and(eq(schema.apps.id, id), eq(schema.apps.developerId, user.id)));
    return c.json({ success: true }, 200);
  })
  // Get applications for a specific app (developer)
  .get("/:id/applications", requireAuth, async (c) => {
    const id = c.req.param("id");
    const appApplications = await db
      .select({
        id: schema.applications.id,
        status: schema.applications.status,
        message: schema.applications.message,
        createdAt: schema.applications.createdAt,
        testerId: schema.applications.testerId,
        testerName: schema.users.name,
        testerImage: schema.users.image,
      })
      .from(schema.applications)
      .leftJoin(schema.users, eq(schema.applications.testerId, schema.users.id))
      .where(eq(schema.applications.appId, id))
      .orderBy(schema.applications.createdAt);
    return c.json({ applications: appApplications }, 200);
  });
