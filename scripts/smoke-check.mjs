import { existsSync } from "node:fs";

const checks = [
  "prisma/schema.prisma",
  "src/app/[locale]/(public)/page.tsx",
  "src/app/[locale]/member/page.tsx",
  "src/app/api/auth/register/route.ts",
  "src/app/api/auth/reset-password/route.ts",
  "middleware.ts",
  ".env.example",
];

const missing = checks.filter((path) => !existsSync(path));

if (missing.length > 0) {
  console.error("Smoke check failed. Missing files:\n" + missing.map((m) => `- ${m}`).join("\n"));
  process.exit(1);
}

console.log("Smoke check passed. Core project files exist.");
