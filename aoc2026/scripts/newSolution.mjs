import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const arg = process.argv[2];
const day = Number.parseInt(arg, 10);

if (!arg || Number.isNaN(day) || day < 1) {
  console.error("Usage: npm start <day>   e.g. npm start 1");
  process.exit(1);
}

const dayDir = `day${String(day).padStart(2, "0")}`; // 1 -> day01, 12 -> day12
const source = join("src", "template", "solution.ts");
const targetDir = join("src", dayDir);
const target = join(targetDir, "solution.ts");

if (!existsSync(source)) {
  console.error(`Template not found: ${source}`);
  process.exit(1);
}

if (existsSync(target)) {
  console.error(`${target} already exists, not overwriting.`);
  process.exit(0);
}

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);
console.log(`Created ${target}`);
