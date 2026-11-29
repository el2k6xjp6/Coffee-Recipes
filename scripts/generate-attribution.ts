/**
 * 依食譜資料更新 ATTRIBUTION.md 的歸屬表。
 * 用法：pnpm attribution
 */
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { recipes } from "@/data/recipes";
import en from "@/messages/en.json";
import {
  TABLE_END,
  TABLE_START,
  buildAttributionRows,
  renderAttributionTable,
} from "@/utils/attribution";

const FILE = "ATTRIBUTION.md";
const markdown = readFileSync(FILE, "utf8");

const start = markdown.indexOf(TABLE_START);
const end = markdown.indexOf(TABLE_END);
if (start === -1 || end === -1 || end < start) {
  console.error(
    `${FILE} is missing the ${TABLE_START} / ${TABLE_END} markers.`,
  );
  process.exit(1);
}

const table = renderAttributionTable(buildAttributionRows(recipes, en));
const next =
  markdown.slice(0, start + TABLE_START.length) +
  "\n\n" +
  table +
  "\n\n" +
  markdown.slice(end);

writeFileSync(FILE, next);
// 讓表格欄寬與專案的 prettier 設定一致
execFileSync("npx", ["prettier", "--write", FILE], { stdio: "ignore" });
console.log(`Updated ${FILE} (${recipes.length} recipes).`);
