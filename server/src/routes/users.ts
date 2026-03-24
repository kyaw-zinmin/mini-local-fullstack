import { Hono } from "hono";
import { db } from "@/database/index";
import { users } from "@/database/schema";
import { eq } from "drizzle-orm";

const router = new Hono()

router.get("/", async (c) => {
  return c.json(db.select().from(users).all())
})

export default router