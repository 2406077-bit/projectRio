import "dotenv/config";
import { defineConfig } from "prisma/config";

const usingSqlite = process.argv.some((arg) => arg.includes("schema.sqlite.prisma"));

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: usingSqlite
      ? process.env.DATABASE_URL_SQLITE ?? "file:./dev.db"
      : process.env.DATABASE_URL ?? "postgresql://user:password@localhost:5432/db",
  },
});
