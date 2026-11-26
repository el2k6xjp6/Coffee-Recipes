/**
 * 資料完整性檢查：新增或修改食譜時，打錯資料會直接測試失敗。
 */
import { describe, expect, it } from "vitest";
import { recipes } from "@/data/recipes";
import { brewGuides } from "@/data/methods";
import { grinders } from "@/data/grinders";
import { getTotalTime } from "@/utils/recipe";
import en from "@/messages/en.json";
import zhTW from "@/messages/zh-TW.json";

const locales = { en, "zh-TW": zhTW } as Record<
  string,
  Record<string, unknown>
>;

const lookup = (messages: Record<string, unknown>, key: string) =>
  key
    .split(".")
    .reduce<unknown>(
      (obj, part) => (obj as Record<string, unknown> | undefined)?.[part],
      messages,
    );

describe.each(recipes.map((r) => [r.id, r] as const))(
  "recipe %s",
  (_, recipe) => {
    it("has steps in time order, starting at 0:00", () => {
      expect(recipe.steps[0].startAt).toBe(0);
      for (let i = 1; i < recipe.steps.length; i++) {
        expect(recipe.steps[i].startAt).toBeGreaterThan(
          recipe.steps[i - 1].startAt,
        );
      }
    });

    it("never decreases the cumulative water", () => {
      for (let i = 1; i < recipe.steps.length; i++) {
        expect(recipe.steps[i].targetWater).toBeGreaterThanOrEqual(
          recipe.steps[i - 1].targetWater,
        );
      }
    });

    it("starts every step before the timer ends", () => {
      const total = getTotalTime(recipe);
      for (const step of recipe.steps) {
        expect(step.startAt).toBeLessThan(total);
      }
    });

    it("keeps each pour window inside its own step", () => {
      recipe.steps.forEach((step, i) => {
        if (step.pourUntil === undefined) return;
        expect(step.pourUntil).toBeGreaterThan(step.startAt);
        const next = recipe.steps[i + 1];
        if (next) expect(step.pourUntil).toBeLessThanOrEqual(next.startAt);
      });
    });

    it("has a ratio that roughly matches its water", () => {
      const ratio = recipe.steps.at(-1)!.targetWater / recipe.defaultCoffee;
      expect(Math.abs(ratio - recipe.ratio)).toBeLessThan(0.2);
    });

    it("has a valid updatedAt date and an https source", () => {
      expect(recipe.updatedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (recipe.sourceUrl) expect(recipe.sourceUrl).toMatch(/^https:\/\//);
    });

    it("is covered by a brewing guide", () => {
      expect(brewGuides.some((g) => g.methods.includes(recipe.method))).toBe(
        true,
      );
    });

    it.each(Object.keys(locales))("has every translation in %s", (locale) => {
      const messages = locales[locale];
      const keys = [
        recipe.nameKey,
        recipe.descriptionKey,
        recipe.grindSize,
        `Methods.${recipe.method}`,
        ...recipe.steps.map((s) => s.noteKey),
        ...recipe.equipment.map((e) => `Equipment.${e}`),
        ...(recipe.optionalEquipment ?? []).map((e) => `Equipment.${e}`),
        ...(recipe.prepNoteKeys ?? []),
        ...Object.values(recipe.feedbackTips ?? {}),
      ];
      // Methods 的 key 本身含有空白和斜線，不能用點分隔查找
      const missing = keys.filter((key) =>
        key.startsWith("Methods.")
          ? typeof (messages.Methods as Record<string, unknown>)[
              key.slice(8)
            ] !== "string"
          : typeof lookup(messages, key) !== "string",
      );
      expect(missing).toEqual([]);
    });
  },
);

describe("site data", () => {
  it("has unique recipe ids", () => {
    const ids = recipes.map((r) => r.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("has guide content in both languages", () => {
    for (const guide of brewGuides) {
      for (const messages of Object.values(locales)) {
        const content = lookup(messages, `BrewGuide.${guide.slug}`) as Record<
          string,
          unknown
        >;
        expect(content, guide.slug).toBeDefined();
        for (const field of ["title", "short", "intro", "taste", "best_for"]) {
          expect(typeof content[field], `${guide.slug}.${field}`).toBe(
            "string",
          );
        }
        expect(content.tips, `${guide.slug}.tips`).toHaveLength(3);
      }
    }
  });

  it("has a range for every brew method on every grinder", () => {
    for (const grinder of grinders) {
      for (const [category, range] of Object.entries(grinder.ranges)) {
        expect(range, `${grinder.id}.${category}`).toHaveLength(2);
      }
      expect(Object.keys(grinder.ranges).sort()).toEqual([
        "aeropress",
        "french_press",
        "moka",
        "pour_over",
        "siphon",
        "steep_release",
      ]);
    }
  });

  it("uses the same translation keys in both languages", () => {
    const flatten = (obj: unknown, prefix = ""): string[] =>
      typeof obj === "object" && obj !== null && !Array.isArray(obj)
        ? Object.entries(obj).flatMap(([k, v]) =>
            flatten(v, prefix ? `${prefix}.${k}` : k),
          )
        : [prefix];
    expect(flatten(en).sort()).toEqual(flatten(zhTW).sort());
  });
});
