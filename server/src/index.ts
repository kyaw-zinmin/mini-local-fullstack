import { config } from "dotenv";
import { Hono } from "hono";
import { cors } from "hono/cors"
import { logger } from "hono/logger"
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static"

import routes from "./routes";

config()

const app = new Hono()
const CLIENT_PORT = process.env.CLIENT_PORT
const SERVER_PORT = Number(process.env.SERVER_PORT!)

app.use("*", logger())
app.use("*", cors({ origin: `http://localhost:${CLIENT_PORT}`}))

// app.get("/", (c) => c.json("Hello from sever"))
app.get("/health", (c) => c.json({ status: "ok "}))

// API Routes
app.route("/api/users", routes.users)

// Serve static client
app.use("/*", serveStatic({ root: "./dist/client"}))
app.get("/*", serveStatic({
  root: "./dist/client",
  rewriteRequestPath: () => "/index.html"
}))

serve({ fetch: app.fetch, port: SERVER_PORT}, () => {
  console.log(`Server running at http://localhost:${SERVER_PORT}`)
})