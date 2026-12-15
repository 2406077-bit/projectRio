import { PrismaClient } from "@prisma/client";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function resolveDatasourceUrl(): string | undefined {
  if (!process.env.VERCEL) return undefined;
  const dest = path.join(os.tmpdir(), "rio-store.db");
  if (!fs.existsSync(dest)) {
    const candidates = [
      path.join(process.cwd(), "prisma", "dev.db"),
      path.join(process.cwd(), ".next", "server", "prisma", "dev.db"),
      path.join(process.cwd(), "prisma", "dev.db"),
    ];
    const src = candidates.find((p) => fs.existsSync(p));
    if (src) fs.copyFileSync(src, dest);
  }
  return `file:${dest}`;
}

const datasourceUrl = resolveDatasourceUrl();

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient(datasourceUrl ? { datasourceUrl } : undefined);

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
