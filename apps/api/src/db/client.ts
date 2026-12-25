import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export function getDatabase() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL belum diatur.");
  }

  return drizzle(databaseUrl, { schema });
}
