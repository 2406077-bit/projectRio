import { execSync } from "node:child_process";

if (!process.env.VERCEL || !process.env.DATABASE_URL) {
  process.exit(0);
}

execSync("npx prisma db push --skip-generate", { stdio: "inherit" });

const { PrismaClient } = await import("@prisma/client");
const prisma = new PrismaClient();
const count = await prisma.product.count();
await prisma.$disconnect();

if (count === 0) {
  execSync("npx tsx prisma/seed.ts", { stdio: "inherit" });
}
