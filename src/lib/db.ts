import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

function createDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    return null;
  }
  try {
    const sql = neon(connectionString);
    return drizzle(sql);
  } catch {
    return null;
  }
}

export const db = createDb();
