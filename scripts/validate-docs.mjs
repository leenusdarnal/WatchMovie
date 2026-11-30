import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const requiredFiles = [
  "README.md",
  "docs/ARCHITECTURE.md",
  "docs/IMPLEMENTATION_ROADMAP.md",
  "docs/FRONTEND_GUIDELINES.md",
  "docs/MODERN_WEB_GUIDANCE.md",
  "docs/PLAYER_EXPERIENCE.md",
  "docs/DESIGN_TOKENS.json",
];

const missing = requiredFiles.filter((file) => !existsSync(resolve(file)));
if (missing.length > 0) {
  console.error("Missing required documentation files:");
  for (const file of missing) console.error(`- ${file}`);
  process.exitCode = 1;
}

try {
  const tokens = JSON.parse(readFileSync("docs/DESIGN_TOKENS.json", "utf8"));
  if (tokens === null || typeof tokens !== "object" || Array.isArray(tokens)) {
    throw new TypeError("Design tokens must be a JSON object.");
  }
  console.log("Design token JSON is valid.");
} catch (error) {
  console.error("Design token JSON validation failed:", error.message);
  process.exitCode = 1;
}

const readme = readFileSync("README.md", "utf8");
const links = [...readme.matchAll(/\]\((docs\/[^)#]+)(?:#[^)]*)?\)/g)].map(
  ([, target]) => target,
);
const brokenLinks = links.filter((target) => !existsSync(resolve(target)));
if (brokenLinks.length > 0) {
  console.error("README contains broken local documentation links:");
  for (const target of brokenLinks) console.error(`- ${target}`);
  process.exitCode = 1;
} else {
  console.log(`All ${links.length} local documentation links resolve.`);
}

if (process.exitCode) {
  console.error("Documentation validation failed.");
} else {
  console.log("Documentation validation passed.");
}
