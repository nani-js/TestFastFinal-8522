import { Hono } from "hono";
import { cors } from "hono/cors";
import { auth } from "./auth";
import { authMiddleware } from "./middleware/auth";
import { appsRouter } from "./routes/apps";
import { applicationsRouter } from "./routes/applications";
import { testersRouter } from "./routes/testers";
import { messagesRouter } from "./routes/messages";
import { dashboardRouter } from "./routes/dashboard";
import { seedRouter } from "./routes/seed";
import { usersRouter } from "./routes/users";

const app = new Hono()
  .use(cors({ origin: "*", credentials: true }))
  // Better Auth must be mounted before basePath
  .on(["GET", "POST"], "/api/auth/*", (c) => auth.handler(c.req.raw))
  .basePath("api")
  .use("*", authMiddleware)
  .route("/apps", appsRouter)
  .route("/applications", applicationsRouter)
  .route("/testers", testersRouter)
  .route("/messages", messagesRouter)
  .route("/dashboard", dashboardRouter)
  .route("/seed", seedRouter)
  .route("/users", usersRouter)
  .get("/health", (c) => c.json({ status: "ok" }, 200));

export type AppType = typeof app;
export default app;
