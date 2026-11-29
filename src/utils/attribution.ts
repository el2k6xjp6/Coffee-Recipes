import type { Recipe } from "@/types/recipes";

/**
 * ATTRIBUTION.md 的食譜歸屬表，由食譜資料自動產生。
 * 新增或修改食譜後執行 `pnpm attribution` 更新；`pnpm test` 會檢查檔案是否同步。
 */
export const TABLE_START = "<!-- attribution-table:start -->";
export const TABLE_END = "<!-- attribution-table:end -->";

export const TABLE_HEADER = ["Recipe", "Credited to", "Source", "Note"];

type Messages = { recipes: Record<string, { name: string }> };

/** 每個食譜一列：名稱、作者、出處、備註 */
export function buildAttributionRows(
  recipes: Recipe[],
  messages: Messages,
): string[][] {
  return recipes.map((recipe) => {
    // nameKey 的格式是 "recipes.<key>.name"
    const key = recipe.nameKey.split(".")[1];
    const name = messages.recipes[key]?.name;
    if (!name) throw new Error(`Missing English name for ${recipe.id}`);

    const credit =
      recipe.author === "Classic" ? "— (general technique)" : recipe.author;
    const source = recipe.sourceUrl
      ? `<${recipe.sourceUrl}>`
      : "— (common technique, no single source)";
    const note = recipe.needsReview ? "⚠️ timings unconfirmed" : "";
    return [name, credit, source, note];
  });
}

/** 轉成 Markdown 表格（欄寬由 prettier 對齊） */
export function renderAttributionTable(rows: string[][]): string {
  const line = (cells: string[]) => `| ${cells.join(" | ")} |`;
  return [
    line(TABLE_HEADER),
    line(TABLE_HEADER.map(() => "---")),
    ...rows.map(line),
  ].join("\n");
}

/** 從 ATTRIBUTION.md 取出標記之間的表格資料列（略過表頭與分隔線） */
export function parseAttributionRows(markdown: string): string[][] {
  const start = markdown.indexOf(TABLE_START);
  const end = markdown.indexOf(TABLE_END);
  if (start === -1 || end === -1 || end < start) {
    throw new Error(
      `ATTRIBUTION.md is missing the ${TABLE_START} / ${TABLE_END} markers`,
    );
  }
  return markdown
    .slice(start + TABLE_START.length, end)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"))
    .slice(2) // 表頭、分隔線
    .map((line) =>
      line
        .slice(1, -1)
        .split("|")
        .map((cell) => cell.trim()),
    );
}
