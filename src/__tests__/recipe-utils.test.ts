import { describe, expect, it } from "vitest";
import { recipes } from "@/data/recipes";
import type { Recipe } from "@/types/recipes";
import {
  buildFourSix,
  formatTime,
  getIce,
  getRelatedRecipes,
  getSecondaryTemp,
  getTotalTime,
  getTotalWater,
  scaleWater,
} from "@/utils/recipe";

const byId = (id: string) => {
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) throw new Error(`recipe not found: ${id}`);
  return recipe;
};

describe("formatTime", () => {
  it("formats seconds as m:ss", () => {
    expect(formatTime(0)).toBe("0:00");
    expect(formatTime(5)).toBe("0:05");
    expect(formatTime(210)).toBe("3:30");
    expect(formatTime(570)).toBe("9:30");
  });

  it("never shows negative time", () => {
    expect(formatTime(-3)).toBe("0:00");
  });
});

describe("water scaling", () => {
  it("uses the last step's water, not coffee × rounded ratio", () => {
    // 30g × 16.7 = 501g；實際食譜是 500g
    const hoffmann = byId("hoffmann-ultimate-v60");
    expect(getTotalWater(hoffmann)).toBe(500);
  });

  it("scales water proportionally with the coffee dose", () => {
    const recipe = byId("tetsu-kasuya-46"); // 20g / 300g
    expect(getTotalWater(recipe, 15)).toBe(225);
    expect(scaleWater(recipe, 60, 30)).toBe(90);
  });

  it("scales ice with the dose", () => {
    const iced = byId("japanese-iced-v60"); // 20g 對 100g 冰
    expect(getIce(iced)).toBe(100);
    expect(getIce(iced, 22)).toBe(110);
    expect(getIce(byId("tetsu-kasuya-46"))).toBeNull();
  });
});

describe("getTotalTime", () => {
  it("prefers the recipe's totalTime", () => {
    expect(getTotalTime(byId("god-devil-switch"))).toBe(180);
  });

  it("falls back to last step + 30s", () => {
    const recipe = { ...byId("chemex-classic"), totalTime: undefined };
    expect(getTotalTime(recipe)).toBe(270 + 30);
  });
});

describe("getSecondaryTemp", () => {
  it("finds the cooler water temperature in Devil's Recipe", () => {
    expect(getSecondaryTemp(byId("god-devil-standard"))).toBe(70);
  });

  it("returns null when every step uses the main temperature", () => {
    expect(getSecondaryTemp(byId("tetsu-kasuya-46"))).toBeNull();
  });
});

describe("buildFourSix", () => {
  const base = byId("tetsu-kasuya-46");
  const pours = (r: Recipe) =>
    r.steps.filter((s) => s.type !== "wait").map((s) => s.targetWater);

  it("standard + balanced matches Kasuya's 60/60 + 3 × 60g, finishing at 3:30", () => {
    const r = buildFourSix(base, "balanced", "standard");
    expect(pours(r)).toEqual([60, 120, 180, 240, 300]);
    expect(r.totalTime).toBe(210);
  });

  it("sweeter puts less water in the first pour (50/70)", () => {
    expect(pours(buildFourSix(base, "sweet", "standard")).slice(0, 2)).toEqual([
      50, 120,
    ]);
  });

  it("brighter puts more water in the first pour (70/50)", () => {
    expect(pours(buildFourSix(base, "bright", "standard")).slice(0, 2)).toEqual(
      [70, 120],
    );
  });

  it("splits the last 60% into 2 or 4 pours", () => {
    expect(pours(buildFourSix(base, "balanced", "light"))).toEqual([
      60, 120, 210, 300,
    ]);
    expect(pours(buildFourSix(base, "balanced", "strong"))).toEqual([
      60, 120, 165, 210, 255, 300,
    ]);
  });

  it("always keeps the first 40% at 40% and ends at the full water", () => {
    for (const taste of ["sweet", "balanced", "bright"] as const) {
      for (const strength of ["light", "standard", "strong"] as const) {
        const r = buildFourSix(base, taste, strength);
        expect(pours(r)[1]).toBe(120);
        expect(r.steps.at(-1)!.targetWater).toBe(300);
        // 最後一步（等待流乾）一定要在總時間之前開始
        expect(r.steps.at(-1)!.startAt).toBeLessThan(r.totalTime!);
      }
    }
  });
});

describe("getRelatedRecipes", () => {
  it("returns other recipes, same brewer first", () => {
    const recipe = byId("tetsu-kasuya-46");
    const related = getRelatedRecipes(recipe, recipes);
    expect(related).toHaveLength(3);
    expect(related.map((r) => r.id)).not.toContain(recipe.id);
    expect(related.every((r) => r.method === "V60")).toBe(true);
  });

  it("falls back to other brewers when there aren't enough", () => {
    const related = getRelatedRecipes(byId("siphon-hario"), recipes);
    expect(related).toHaveLength(3);
  });
});
