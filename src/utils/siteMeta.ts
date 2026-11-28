/**
 * 首頁的標題與描述（搜尋結果和社群分享看到的文字）。
 * 抽出來以便測試長度：標題太長會被 Google 截斷，描述通常在 160 字元內。
 */
export const SITE_NAME = "Coffee Brew Timer";

export function getHomeMeta(locale: string) {
  const isZh = locale === "zh-TW";
  return isZh
    ? {
        title: "手沖咖啡計時器｜粕谷哲 4:6、惡魔手沖、V60 食譜",
        description:
          "免費手沖咖啡計時器，收錄粕谷哲 4:6、惡魔手沖、Hoffmann V60、Switch、愛樂壓等附出處的食譜，依粉量自動換算，沖完還能調整下一杯。",
      }
    : {
        title: "Coffee Brew Timer – Kasuya 4:6, Hoffmann V60 & More Recipes",
        description:
          "Free step-by-step brew timer with sourced pro recipes: Kasuya's 4:6 & Devil's Recipe, Hoffmann's V60, Switch, AeroPress. Scales to your dose.",
      };
}
