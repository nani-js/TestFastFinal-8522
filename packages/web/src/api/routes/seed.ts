import { Hono } from "hono";
import { db } from "../database";
import * as schema from "../database/schema";
import { nanoid } from "../utils";
import { eq } from "drizzle-orm";

// Seed route for demo data only
export const seedRouter = new Hono()
  .post("/", async (c) => {
    // Check if already seeded
    const existing = await db.select().from(schema.users).limit(1);
    if (existing.length > 0) {
      return c.json({ message: "Already seeded" }, 200);
    }

    // Create mock developer users
    const devId1 = nanoid();
    const devId2 = nanoid();
    const testerId1 = nanoid();
    const testerId2 = nanoid();
    const testerId3 = nanoid();
    const testerId4 = nanoid();

    await db.insert(schema.users).values([
      { id: devId1, name: "Alex Johnson", email: "alex@devco.io", role: "developer", emailVerified: true, image: null },
      { id: devId2, name: "Sarah Chen", email: "sarah@techstartup.com", role: "developer", emailVerified: true, image: null },
      { id: testerId1, name: "Rahul Sharma", email: "rahul@tester.com", role: "tester", emailVerified: true, image: null },
      { id: testerId2, name: "Priya Patel", email: "priya@tester.com", role: "tester", emailVerified: true, image: null },
      { id: testerId3, name: "Mohamed Ali", email: "mo@tester.com", role: "tester", emailVerified: true, image: null },
      { id: testerId4, name: "Jessica Wu", email: "jess@tester.com", role: "tester", emailVerified: true, image: null },
    ]);

    // Tester profiles
    await db.insert(schema.testerProfiles).values([
      {
        id: nanoid(), userId: testerId1, bio: "Experienced mobile tester with 3 years testing Android apps. Passionate about UI/UX quality.", 
        devices: JSON.stringify(["Samsung Galaxy S22", "Pixel 7"]), skills: JSON.stringify(["Android", "UI Testing", "Bug Reporting"]),
        languages: JSON.stringify(["English", "Hindi"]), experience: "expert", completedTests: 47, rating: 4.9, isPremium: true,
      },
      {
        id: nanoid(), userId: testerId2, bio: "iOS specialist with a background in QA engineering. I test apps on multiple Apple devices.", 
        devices: JSON.stringify(["iPhone 14 Pro", "iPad Air"]), skills: JSON.stringify(["iOS", "Regression Testing", "Performance Testing"]),
        languages: JSON.stringify(["English", "Gujarati"]), experience: "expert", completedTests: 32, rating: 4.8, isPremium: true,
      },
      {
        id: nanoid(), userId: testerId3, bio: "Cross-platform tester. I own both Android and iOS devices and test real-world user scenarios.", 
        devices: JSON.stringify(["OnePlus 11", "iPhone 13"]), skills: JSON.stringify(["Cross-platform", "Functional Testing", "Usability Testing"]),
        languages: JSON.stringify(["English", "Arabic"]), experience: "intermediate", completedTests: 18, rating: 4.6, isPremium: false,
      },
      {
        id: nanoid(), userId: testerId4, bio: "Web & Android app tester. Quick turnaround, detailed bug reports, fast communication.", 
        devices: JSON.stringify(["Pixel 6a", "MacBook Pro"]), skills: JSON.stringify(["Web Testing", "Android", "Chrome DevTools"]),
        languages: JSON.stringify(["English", "Mandarin"]), experience: "intermediate", completedTests: 24, rating: 4.7, isPremium: false,
      },
    ]);

    // Apps
    const app1Id = nanoid();
    const app2Id = nanoid();
    const app3Id = nanoid();
    await db.insert(schema.apps).values([
      {
        id: app1Id, developerId: devId1, title: "FitTrack Pro", description: "A fitness tracking app with workout logging, calorie counter, and social features. Need testers for Google Play closed testing phase.",
        platform: "android", reward: 500, testersRequired: 10, testingDays: 14, apkLink: "https://play.google.com/apps/testing/fittrack", screenshots: "[]", status: "active",
      },
      {
        id: app2Id, developerId: devId1, title: "InvoiceZap", description: "Freelancer invoice generator app. Create, send, and track invoices from your phone. MVP stage, needs core flow testing.",
        platform: "android", reward: 300, testersRequired: 5, testingDays: 7, apkLink: null, screenshots: "[]", status: "active",
      },
      {
        id: app3Id, developerId: devId2, title: "StudyMate AI", description: "AI-powered study companion for students. Flash cards, quizzes, and smart revision scheduling. iOS beta testing needed.",
        platform: "ios", reward: 750, testersRequired: 8, testingDays: 21, apkLink: "https://testflight.apple.com/join/studymate", screenshots: "[]", status: "active",
      },
    ]);

    // Applications
    await db.insert(schema.applications).values([
      { id: nanoid(), appId: app1Id, testerId: testerId1, status: "accepted", message: "I have 2 Samsung devices perfect for this test." },
      { id: nanoid(), appId: app1Id, testerId: testerId3, status: "pending", message: "I can test on OnePlus 11 and provide detailed reports." },
      { id: nanoid(), appId: app2Id, testerId: testerId4, status: "pending", message: "Happy to test the invoice flow end to end!" },
      { id: nanoid(), appId: app3Id, testerId: testerId2, status: "accepted", message: "iPhone 14 Pro ready, I test iOS apps daily." },
    ]);

    // Messages
    await db.insert(schema.messages).values([
      { id: nanoid(), senderId: devId1, receiverId: testerId1, content: "Hey Rahul, welcome aboard! Please install the APK and start testing.", read: true },
      { id: nanoid(), senderId: testerId1, receiverId: devId1, content: "Thanks! I'll start with the onboarding flow. Will send a report by tomorrow.", read: true },
      { id: nanoid(), senderId: devId1, receiverId: testerId1, content: "Perfect. Focus on the workout tracking and sync features first.", read: false },
    ]);

    return c.json({ message: "Seeded successfully" }, 200);
  });
