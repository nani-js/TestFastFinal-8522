import { Hono } from "hono";
import { eq, and, count, sql } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";

export const dashboardRouter = new Hono()
  .use("*", authMiddleware)
  .use("*", requireAuth)
  // Developer stats
  .get("/developer", async (c) => {
    const user = c.get("user")!;
    const myApps = await db
      .select({ id: schema.apps.id, status: schema.apps.status, reward: schema.apps.reward, testersRequired: schema.apps.testersRequired })
      .from(schema.apps)
      .where(eq(schema.apps.developerId, user.id));

    const appIds = myApps.map((a) => a.id);
    let totalTesters = 0;
    let pendingApplications = 0;
    let totalSpent = 0;

    if (appIds.length > 0) {
      const allApplications = await db
        .select({ appId: schema.applications.appId, status: schema.applications.status })
        .from(schema.applications)
        .where(sql`${schema.applications.appId} IN (${appIds.map(() => "?").join(",")})`)

      totalTesters = allApplications.filter((a) => a.status === "accepted").length;
      pendingApplications = allApplications.filter((a) => a.status === "pending").length;

      myApps.forEach((app) => {
        const accepted = allApplications.filter((a) => a.appId === app.id && a.status === "accepted").length;
        totalSpent += accepted * app.reward;
      });
    }

    return c.json({
      activeApps: myApps.filter((a) => a.status === "active").length,
      totalApps: myApps.length,
      totalTesters,
      pendingApplications,
      totalSpent,
    }, 200);
  })
  // Tester stats
  .get("/tester", async (c) => {
    const user = c.get("user")!;
    const myApplications = await db
      .select({
        id: schema.applications.id,
        status: schema.applications.status,
        appId: schema.applications.appId,
        reward: schema.apps.reward,
        testingDays: schema.apps.testingDays,
      })
      .from(schema.applications)
      .leftJoin(schema.apps, eq(schema.applications.appId, schema.apps.id))
      .where(eq(schema.applications.testerId, user.id));

    const activeTests = myApplications.filter((a) => a.status === "accepted").length;
    const completedTests = myApplications.filter((a) => a.status === "accepted").length; // simplified
    const pendingTests = myApplications.filter((a) => a.status === "pending").length;
    const earnings = myApplications
      .filter((a) => a.status === "accepted")
      .reduce((sum, a) => sum + (a.reward ?? 0), 0);

    return c.json({
      activeTests,
      completedTests,
      pendingTests,
      totalApplications: myApplications.length,
      earnings,
    }, 200);
  })
  // Get current user info
  .get("/me", async (c) => {
    const user = c.get("user")!;
    const [dbUser] = await db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, user.id));
    return c.json({ user: dbUser ?? user }, 200);
  });
