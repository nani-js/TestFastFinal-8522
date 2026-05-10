import { Hono } from "hono";
import { eq, ne, and, sql } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";
import { nanoid } from "../utils";

export const appsRouter = new Hono()
  .use("*", authMiddleware)
  // List all apps (for testers) — filtered by tester's device platform
  .get("/", async (c) => {
    const user = c.get("user");

    // Get tester's devices if logged in
    let testerDevices: string[] = [];
    if (user) {
      const [profile] = await db
        .select({ devices: schema.testerProfiles.devices })
        .from(schema.testerProfiles)
        .where(eq(schema.testerProfiles.userId, user.id))
        .limit(1);
      if (profile?.devices) {
        try { testerDevices = JSON.parse(profile.devices); } catch {}
      }
    }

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

    // Filter by platform if tester has devices set
    const filtered = testerDevices.length > 0
      ? allApps.filter(a => testerDevices.includes(a.platform))
      : allApps;

    return c.json({ apps: filtered }, 200);
  })
  // Get developer's own apps with accepted tester counts
  .get("/mine", requireAuth, async (c) => {
    const user = c.get("user")!;
    const myApps = await db
      .select()
      .from(schema.apps)
      .where(eq(schema.apps.developerId, user.id))
      .orderBy(schema.apps.createdAt);

    // Get accepted application counts for all apps in one query
    const acceptedCounts = await db
      .select({
        appId: schema.applications.appId,
        count: sql<number>`cast(count(*) as int)`,
      })
      .from(schema.applications)
      .where(
        and(
          eq(schema.applications.status, "accepted"),
          sql`${schema.applications.appId} IN (SELECT id FROM apps WHERE developer_id = ${user.id})`
        )
      )
      .groupBy(schema.applications.appId);

    const countMap = Object.fromEntries(acceptedCounts.map(r => [r.appId, r.count]));

    const appsWithCounts = myApps.map(app => ({
      ...app,
      acceptedCount: countMap[app.id] ?? 0,
    }));

    return c.json({ apps: appsWithCounts }, 200);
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
        logoUrl: body.logoUrl ?? null,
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
        logoUrl: body.logoUrl,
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
