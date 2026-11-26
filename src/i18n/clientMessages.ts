import type { AbstractIntlMessages } from "next-intl";

/**
 * 送到瀏覽器的翻譯只挑 client component 需要的部分。
 * 只在伺服器使用的（BrewGuide、Seo、NotFound 等）不會出現在頁面的 payload 裡。
 */

/** 全站共用：食譜卡片、首頁篩選 */
export const BASE_NAMESPACES = [
  "common",
  "Methods",
  "Recipe",
  "Equipment",
  "recipes",
  "Index",
  "Footer",
] as const;

/** 食譜頁額外需要：準備頁、計時器、回饋、磨豆機等 */
export const RECIPE_NAMESPACES = [
  ...BASE_NAMESPACES,
  "steps",
  "Grind",
  "PrepNotes",
  "Timer",
  "Feedback",
  "Grinder",
  "FourSix",
  "NoScale",
] as const;

export function pickMessages(
  messages: AbstractIntlMessages,
  namespaces: readonly string[],
): AbstractIntlMessages {
  return Object.fromEntries(
    namespaces.filter((ns) => ns in messages).map((ns) => [ns, messages[ns]]),
  );
}
