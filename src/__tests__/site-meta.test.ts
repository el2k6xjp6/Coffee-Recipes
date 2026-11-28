import { describe, expect, it } from "vitest";
import { getHomeMeta } from "@/utils/siteMeta";

// 以「字元寬度」估算：中文字約為英文的兩倍寬
const width = (text: string) =>
  [...text].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e80 ? 2 : 1), 0);

describe.each(["en", "zh-TW"])("home meta (%s)", (locale) => {
  const { title, description } = getHomeMeta(locale);

  it("keeps the title short enough for search results", () => {
    expect(width(title)).toBeLessThanOrEqual(64);
  });

  it("keeps the description short enough for search results", () => {
    expect(width(description)).toBeLessThanOrEqual(165);
    expect(width(description)).toBeGreaterThanOrEqual(70);
  });

  it("mentions the recipes people search for", () => {
    expect(title).toMatch(/4:6/);
    expect(title).toMatch(/V60/);
  });
});
