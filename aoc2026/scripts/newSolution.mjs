import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const arg = process.argv[2];
const day = Number.parseInt(arg, 10);

if (!arg || Number.isNaN(day) || day < 1) {
  console.error("Usage: npm start <day>   e.g. npm start 1");
  process.exit(1);
}

const dayDir = `day${String(day).padStart(2, "0")}`; // 1 -> day01, 12 -> day12
const templateDir = join("src", "template");
const targetDir = join("src", dayDir);

// template file -> file name in the day folder
const files = [
  ["solution.ts", "solution.ts"],
  ["test.ts", `${dayDir}.test.ts`],
];

mkdirSync(targetDir, { recursive: true });

for (const [templateName, targetName] of files) {
  const source = join(templateDir, templateName);
  const target = join(targetDir, targetName);

  if (!existsSync(source)) {
    console.warn(`Template not found: ${source}, skipping.`);
    continue;
  }

  if (existsSync(target)) {
    console.log(`${target} already exists, skipping.`);
    continue;
  }

  copyFileSync(source, target);
  console.log(`Created ${target}`);
}
