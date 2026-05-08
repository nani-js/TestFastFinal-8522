import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db } from "../database";
import * as schema from "../database/schema";
import { requireAuth, authMiddleware } from "../middleware/auth";
import { nanoid } from "../utils";

export const testersRouter = new Hono()
  .use("*", authMiddleware)
  // List all testers
  .get("/", async (c) => {
    const testers = await db
      .select({
        id: schema.testerProfiles.id,
        userId: schema.testerProfiles.userId,
        bio: schema.testerProfiles.bio,
        devices: schema.testerProfiles.devices,
        skills: schema.testerProfiles.skills,
        languages: schema.testerProfiles.languages,
        experience: schema.testerProfiles.experience,
        completedTests: schema.testerProfiles.completedTests,
        rating: schema.testerProfiles.rating,
        isPremium: schema.testerProfiles.isPremium,
        name: schema.users.name,
        image: schema.users.image,
        email: schema.users.email,
      })
      .from(schema.testerProfiles)
      .leftJoin(schema.users, eq(schema.testerProfiles.userId, schema.users.id))
      .orderBy(schema.testerProfiles.isPremium);
    return c.json({ testers }, 200);
  })
  // Get tester profile
  .get("/profile", requireAuth, async (c) => {
    const user = c.get("user")!;
    const [profile] = await db
      .select()
      .from(schema.testerProfiles)
      .where(eq(schema.testerProfiles.userId, user.id));
    return c.json({ profile: profile ?? null }, 200);
  })
  // Create/update tester profile (POST or PUT)
  .post("/profile", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json();
    const existing = await db
      .select()
      .from(schema.testerProfiles)
      .where(eq(schema.testerProfiles.userId, user.id));
    if (existing.length > 0) {
      const [profile] = await db
        .update(schema.testerProfiles)
        .set({
          bio: body.bio,
          devices: JSON.stringify(body.devices ?? []),
          skills: JSON.stringify(body.skills ?? []),
          languages: JSON.stringify(body.languages ?? []),
          experience: body.experience ?? "beginner",
        })
        .where(eq(schema.testerProfiles.userId, user.id))
        .returning();
      return c.json({ profile }, 200);
    } else {
      const [profile] = await db
        .insert(schema.testerProfiles)
        .values({
          id: nanoid(),
          userId: user.id,
          bio: body.bio,
          devices: JSON.stringify(body.devices ?? []),
          skills: JSON.stringify(body.skills ?? []),
          languages: JSON.stringify(body.languages ?? []),
          experience: body.experience ?? "beginner",
        })
        .returning();
      return c.json({ profile }, 201);
    }
  })
  .put("/profile", requireAuth, async (c) => {
    const user = c.get("user")!;
    const body = await c.req.json();
    const existing = await db
      .select()
      .from(schema.testerProfiles)
      .where(eq(schema.testerProfiles.userId, user.id));
    if (existing.length > 0) {
      const [profile] = await db
        .update(schema.testerProfiles)
        .set({
          bio: body.bio,
          devices: JSON.stringify(body.devices ?? []),
          skills: JSON.stringify(body.skills ?? []),
          languages: JSON.stringify(body.languages ?? []),
          experience: body.experience ?? "beginner",
        })
        .where(eq(schema.testerProfiles.userId, user.id))
        .returning();
      return c.json({ profile }, 200);
    } else {
      const [profile] = await db
        .insert(schema.testerProfiles)
        .values({
          id: nanoid(),
          userId: user.id,
          bio: body.bio,
          devices: JSON.stringify(body.devices ?? []),
          skills: JSON.stringify(body.skills ?? []),
          languages: JSON.stringify(body.languages ?? []),
          experience: body.experience ?? "beginner",
        })
        .returning();
      return c.json({ profile }, 201);
    }
  });
