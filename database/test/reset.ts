import Database from "better-sqlite3";
import { config } from "dotenv";
import { resolve } from "path";

config()

const dbPath = resolve(process.env.DB_PATH!)
console.log(`DB Path: ${dbPath.split("/").pop()}`)
const db = new Database(dbPath)

console.log("Clearing db data...")

db.exec(`
  PRAGMA foreign_keys = OFF;
  DELETE FROM users;  
  DELETE FROM sqlite_sequence;
  PRAGMA foreign_keys = ON;
`)

db.close()
console.log("✔ All tables have been cleared, IDs reset to 1.")