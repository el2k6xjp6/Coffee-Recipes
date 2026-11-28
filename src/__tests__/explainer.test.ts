import { describe, expect, it } from "vitest";
import { recipes } from "@/data/recipes";
import en from "@/messages/en.json";
import zhTW from "@/messages/zh-TW.json";

type Explainer = {
  title: string;
  intro: string;
  sections: { h: string; p: string }[];
  sources: { label: string; url: string }[];
};

const explainers = {
  en: en.Explainer,
  "zh-TW": zhTW.Explainer,
} as unknown as Record<
  string,
  Record<string, Explainer> & { sources_title: string }
>;

describe.each(Object.keys(explainers))("explainers (%s)", (locale) => {
  const all = explainers[locale];
  const keys = ["four_six", "devil"];

  it.each(keys)("%s has a title, intro, sections and https sources", (key) => {
    const e = all[key];
    expect(e.title.length).toBeGreaterThan(5);
    expect(e.intro.length).toBeGreaterThan(40);
    expect(e.sections.length).toBeGreaterThanOrEqual(4);
    for (const s of e.sections) {
      expect(s.h.length).toBeGreaterThan(0);
      expect(s.p.length).toBeGreaterThan(30);
    }
    expect(e.sources.length).toBeGreaterThanOrEqual(2);
    for (const src of e.sources) {
      expect(src.label.length).toBeGreaterThan(0);
      expect(src.url).toMatch(/^https:\/\//);
    }
  });

  it("has a title for the sources list", () => {
    expect(all.sources_title.length).toBeGreaterThan(0);
  });
});

describe("explainers across languages and recipes", () => {
  it("has the same sections and sources in both languages", () => {
    for (const key of ["four_six", "devil"]) {
      const a = explainers.en[key];
      const b = explainers["zh-TW"][key];
      expect(a.sections.length).toBe(b.sections.length);
      expect(a.sources.map((s) => s.url)).toEqual(b.sources.map((s) => s.url));
    }
  });

  it("only points recipes at explainers that exist", () => {
    for (const recipe of recipes) {
      if (!recipe.explainerKey) continue;
      expect(explainers.en[recipe.explainerKey], recipe.id).toBeDefined();
      expect(explainers["zh-TW"][recipe.explainerKey], recipe.id).toBeDefined();
    }
  });
});
