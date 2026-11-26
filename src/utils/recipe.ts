import type { Difficulty, Equipment, Recipe } from "@/types/recipes";

/** 幾乎每個食譜都需要，卡片上不重複顯示 */
export const BASIC_EQUIPMENT: Equipment[] = [
  "scale",
  "grinder",
  "gooseneck_kettle",
];

export const formatTime = (totalSeconds: number) => {
  const s = Math.max(0, Math.round(totalSeconds));
  return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;
};

export const getTotalTime = (recipe: Recipe) =>
  recipe.totalTime ?? recipe.steps[recipe.steps.length - 1].startAt + 30;

/** 依粉量等比例換算某一步的累計水量 */
export const scaleWater = (recipe: Recipe, water: number, coffee: number) =>
  Math.round((water / recipe.defaultCoffee) * coffee);

/**
 * 總水量以最後一步的累計水量為準
 * （ratio 是四捨五入過的值，例如 16.7，直接相乘會得到 501g）
 */
export const getTotalWater = (recipe: Recipe, coffee = recipe.defaultCoffee) =>
  scaleWater(recipe, recipe.steps[recipe.steps.length - 1].targetWater, coffee);

/** 首頁排序用：新手友善的排前面 */
export const DIFFICULTY_RANK: Record<Difficulty, number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
};

/** 冰塊重量跟著粉量等比例換算 */
export const getIce = (recipe: Recipe, coffee = recipe.defaultCoffee) =>
  recipe.ice ? Math.round((recipe.ice / recipe.defaultCoffee) * coffee) : null;

/** 食譜中與主要水溫不同的溫度（例如惡魔手沖的 70°C） */
export const getSecondaryTemp = (recipe: Recipe) => {
  const temps = recipe.steps
    .map((s) => s.temp)
    .filter((t): t is number => t !== undefined && t !== recipe.temp);
  return temps.length ? Math.min(...temps) : null;
};

// --- 粕谷哲 4:6 的風味 / 濃度選項 ---
// 依據：2016 WBrC 逐字稿（Kurasu）、2022 Hario UK 訪談
// 前 40% 分兩段：第一段水越少越甜，越多越酸。後 60% 等分：次數越多越濃。

export type FourSixTaste = "sweet" | "balanced" | "bright";
export type FourSixStrength = "light" | "standard" | "strong";

/** 前 40%（以 20g / 300g 為基準的 120g）怎麼分成兩段 */
const TASTE_SPLIT: Record<FourSixTaste, [number, number]> = {
  sweet: [50, 70],
  balanced: [60, 60],
  bright: [70, 50],
};

/** 後 60%（180g）分成幾次倒 */
export const STRENGTH_POURS: Record<FourSixStrength, number> = {
  light: 2,
  standard: 3,
  strong: 4,
};

const POUR_INTERVAL = 45; // 粕谷哲：每 45 秒倒一次
const FINISH_AFTER_LAST_POUR = 30; // 最後一次注水後 30 秒移開濾杯（標準版 3:00 → 3:30）

/** 依選項產生 4:6 的步驟與總時間（水量以 recipe.defaultCoffee 為基準） */
export function buildFourSix(
  recipe: Recipe,
  taste: FourSixTaste,
  strength: FourSixStrength,
): Recipe {
  const total = recipe.steps[recipe.steps.length - 1].targetWater; // 300g
  const first40 = (total * 0.4) / 120; // 依總水量等比例縮放分配
  const [a, b] = TASTE_SPLIT[taste].map((g) => Math.round(g * first40));
  const n = STRENGTH_POURS[strength];
  const remaining = total - a - b;

  const steps: Recipe["steps"] = [
    { type: "bloom", startAt: 0, targetWater: a, noteKey: "steps.bloom" },
    {
      type: "pour",
      startAt: POUR_INTERVAL,
      targetWater: a + b,
      noteKey: "steps.pour_sweetness",
    },
  ];
  for (let i = 1; i <= n; i++) {
    steps.push({
      type: "pour",
      startAt: POUR_INTERVAL * (i + 1),
      targetWater: i === n ? total : Math.round(a + b + (remaining * i) / n),
      noteKey: i === n ? "steps.pour_final" : "steps.pour_strength",
    });
  }
  const lastPour = steps[steps.length - 1].startAt;
  steps.push({
    type: "wait",
    startAt: lastPour + FINISH_AFTER_LAST_POUR / 2,
    targetWater: total,
    noteKey: "steps.drain",
  });

  return { ...recipe, steps, totalTime: lastPour + FINISH_AFTER_LAST_POUR };
}

/** 相關食譜：相同器具優先，其次相同難度，最多 limit 個 */
export function getRelatedRecipes(recipe: Recipe, all: Recipe[], limit = 3) {
  const score = (r: Recipe) =>
    (r.method === recipe.method ? 2 : 0) +
    (r.difficulty === recipe.difficulty ? 1 : 0);
  return all
    .filter((r) => r.id !== recipe.id)
    .map((r, i) => ({ r, s: score(r), i }))
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, limit)
    .map(({ r }) => r);
}
