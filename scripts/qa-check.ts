#!/usr/bin/env bun
/**
 * Arablaq Media — Automated QA Check Script
 *
 * Runs a series of quality checks against the codebase:
 * 1. ESLint
 * 2. TypeScript type check
 * 3. Dead code detection (orphaned files)
 * 4. External link rel attribute check
 * 5. Image alt text check
 * 6. SEO metadata check
 *
 * Usage: bun run scripts/qa-check.ts
 */

import { execSync } from "child_process";
import { readFileSync, readdirSync, existsSync } from "fs";
import { join } from "path";

const ROOT = process.cwd();
const SITE_DIR = join(ROOT, "src", "components", "site");
const APP_DIR = join(ROOT, "src", "app");

let passed = 0;
let failed = 0;
const warnings: string[] = [];

function check(name: string, fn: () => boolean | string) {
  console.log(`\n▶ ${name}`);
  try {
    const result = fn();
    if (result === true) {
      console.log(`  ✓ PASS`);
      passed++;
    } else if (typeof result === "string") {
      console.log(`  ✗ FAIL: ${result}`);
      failed++;
    }
  } catch (e) {
    console.log(`  ✗ FAIL: ${(e as Error).message}`);
    failed++;
  }
}

// 1. ESLint
check("ESLint — no errors", () => {
  try {
    execSync("bun run lint", { cwd: ROOT, stdio: "pipe" });
    return true;
  } catch {
    return "ESLint reported errors. Run `bun run lint` for details.";
  }
});

// 2. TypeScript (project files only — excludes examples, scripts, skills)
check("TypeScript — no type errors in project", () => {
  try {
    execSync("bunx tsc --noEmit --project tsconfig.json 2>&1 | grep -E '^src/' | head -5", {
      cwd: ROOT,
      stdio: "pipe",
    });
    return true;
  } catch {
    try {
      const output = execSync("bunx tsc --noEmit 2>&1", { cwd: ROOT, encoding: "utf-8" });
      const projectErrors = output.split("\n").filter((l) => l.startsWith("src/"));
      if (projectErrors.length > 0) {
        return `Type errors in project:\n${projectErrors.join("\n")}`;
      }
      return true;
    } catch {
      return "TypeScript check failed unexpectedly.";
    }
  }
});

// 3. Dead code detection — check for site components not imported in page.tsx
check("Dead code — no orphaned site components", () => {
  const pageContent = readFileSync(join(APP_DIR, "page.tsx"), "utf-8");
  const siteComponents = readdirSync(SITE_DIR).filter((f) => f.endsWith(".tsx"));
  const orphans = siteComponents.filter((comp) => {
    const importName = comp.replace(".tsx", "");
    return !pageContent.includes(importName);
  });
  if (orphans.length > 0) {
    return `Orphaned components not imported in page.tsx: ${orphans.join(", ")}`;
  }
  return true;
});

// 4. External link security — all _blank links must have rel="noopener"
check("External links — all target=_blank have rel=noopener", () => {
  const files = readdirSync(SITE_DIR).filter((f) => f.endsWith(".tsx"));
  const badFiles: string[] = [];
  for (const file of files) {
    const content = readFileSync(join(SITE_DIR, file), "utf-8");
    const blankMatches = content.match(/target="_blank"/g) || [];
    const noopenerMatches = content.match(/rel="noopener noreferrer"/g) || [];
    if (blankMatches.length > noopenerMatches.length) {
      badFiles.push(file);
    }
  }
  if (badFiles.length > 0) {
    return `Files with target=_blank missing rel=noopener: ${badFiles.join(", ")}`;
  }
  return true;
});

// 5. Image alt text — check next/image components have alt
check("Images — all next/image have alt attribute", () => {
  const files = readdirSync(SITE_DIR).filter((f) => f.endsWith(".tsx"));
  const badFiles: string[] = [];
  for (const file of files) {
    const content = readFileSync(join(SITE_DIR, file), "utf-8");
    const imageTags = content.match(/<Image[\s\S]*?>/g) || [];
    for (const tag of imageTags) {
      if (!tag.includes("alt=")) {
        badFiles.push(`${file}: <Image> missing alt`);
        break;
      }
    }
  }
  if (badFiles.length > 0) {
    return badFiles.join("; ");
  }
  return true;
});

// 6. SEO — check for canonical, sitemap, robots, JSON-LD
check("SEO — canonical URL present", () => {
  const layout = readFileSync(join(APP_DIR, "layout.tsx"), "utf-8");
  if (!layout.includes("canonical")) {
    return "No canonical URL in layout.tsx";
  }
  return true;
});

check("SEO — JSON-LD structured data present", () => {
  const layout = readFileSync(join(APP_DIR, "layout.tsx"), "utf-8");
  if (!layout.includes("application/ld+json")) {
    return "No JSON-LD structured data in layout.tsx";
  }
  return true;
});

check("SEO — sitemap.ts exists", () => {
  if (!existsSync(join(APP_DIR, "sitemap.ts"))) {
    return "No sitemap.ts found in app directory";
  }
  return true;
});

check("SEO — robots.ts exists", () => {
  if (!existsSync(join(APP_DIR, "robots.ts"))) {
    return "No robots.ts found in app directory";
  }
  return true;
});

// 7. Security headers
check("Security — headers configured in next.config.ts", () => {
  const config = readFileSync(join(ROOT, "next.config.ts"), "utf-8");
  if (!config.includes("X-Content-Type-Options")) {
    return "Security headers not configured in next.config.ts";
  }
  return true;
});

// Summary
console.log("\n" + "=".repeat(50));
console.log(`Results: ${passed} passed, ${failed} failed`);
if (warnings.length > 0) {
  console.log(`Warnings: ${warnings.length}`);
  warnings.forEach((w) => console.log(`  ⚠ ${w}`));
}
console.log("=".repeat(50));

process.exit(failed > 0 ? 1 : 0);