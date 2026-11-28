import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";

/**
 * README 的「待建立索引網址」清單必須涵蓋 sitemap 的每一個網址，
 * 新增食譜或沖法頁卻忘了更新清單時，測試會失敗。
 */
describe("README indexing checklist", () => {
  const readme = readFileSync("README.md", "utf8");
  const urls = sitemap().map((entry) => entry.url);

  it("lists every sitemap URL", () => {
    const missing = urls.filter(
      (url) =>
        !readme.includes(`- [ ] ${url}`) && !readme.includes(`- [x] ${url}`),
    );
    expect(missing).toEqual([]);
  });

  it("does not list URLs that are not in the sitemap", () => {
    const listed = [
      ...readme.matchAll(/- \[[ x]\] (https:\/\/coffee\.el2k6xjp6\.com\S+)/g),
    ].map((m) => m[1]);
    expect(listed.filter((url) => !urls.includes(url))).toEqual([]);
  });
});
