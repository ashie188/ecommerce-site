
import pg from "pg";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new pg.Client({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === "true"
    ? { rejectUnauthorized: false }
    : false
});

async function migrate() {
  try {
    await db.connect();

    const sql = fs.readFileSync(
      path.join(__dirname, "/001_create_tables.sql"),
      "utf8"
    );

    await db.query(sql);

    console.log("Database migration completed successfully");
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await db.end();
  }
}

migrate();
