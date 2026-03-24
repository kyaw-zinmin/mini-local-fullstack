import Database from "better-sqlite3";
import { resolve } from "path";
import { config } from "dotenv";

config()

const dbPath = resolve(process.env.DB_PATH!)
// console.log(`Database: ${dbPath.split("/").pop()}`)
console.log(`DB Path: ${dbPath}`)
const db = new Database(dbPath)
db.pragma("foreign_keys = ON")

console.log("Seeding database...")

db.exec(`
  PRAGMA foreign_keys = OFF;
  DELETE FROM users;
  DELETE FROM sqlite_sequence;
  PRAGMA foreign_keys = ON;  
`)

const insertUser = db.prepare(`
  INSERT INTO users (name, age, nationality, phone_number)
  VALUES (@name, @age, @nationality, @phone_number)
`)

insertUser.run({
  name: "Sandwish",
  age: 23,
  nationality: "County X",
  phone_number: "Phone number"
})

db.close()
console.log("✔ DB seeded")