import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { recipes } from "@/data/recipes";
import en from "@/messages/en.json";
import {
  buildAttributionRows,
  parseAttributionRows,
} from "@/utils/attribution";

describe("ATTRIBUTION.md", () => {
  const expected = buildAttributionRows(recipes, en);

  it("is in sync with the recipe data (run `pnpm attribution` if this fails)", () => {
    const actual = parseAttributionRows(readFileSync("ATTRIBUTION.md", "utf8"));
    expect(actual).toEqual(expected);
  });

  it("has one row per recipe", () => {
    expect(expected).toHaveLength(recipes.length);
  });

  it("credits generic techniques without inventing an author or source", () => {
    const classic = recipes.filter((r) => r.author === "Classic");
    expect(classic.length).toBeGreaterThan(0);
    for (const recipe of classic) {
      const row = expected[recipes.indexOf(recipe)];
      expect(row[1]).toMatch(/general technique/);
      if (!recipe.sourceUrl) expect(row[2]).toMatch(/no single source/);
    }
  });

  it("links every sourced recipe to its source", () => {
    for (const recipe of recipes.filter((r) => r.sourceUrl)) {
      expect(expected[recipes.indexOf(recipe)][2]).toBe(
        `<${recipe.sourceUrl}>`,
      );
    }
  });
});
