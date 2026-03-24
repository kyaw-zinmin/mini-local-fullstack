import Database from "better-sqlite3"
import { drizzle } from "drizzle-orm/better-sqlite3"
import { resolve } from "path"
import { config } from "dotenv"
import * as schema from "./schema"

config()

const dbPath = resolve(process.env.DB_PATH!)

const sqlite = new Database(dbPath)
sqlite.pragma("foreign_keys = ON")
sqlite.pragma("journal_mode = WAL")

export const db = drizzle(sqlite, { schema })
export { sqlite }