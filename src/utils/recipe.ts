import type { Difficulty, Equipment, Recipe } from "@/types/recipes";

/** 幾乎每個食譜都需要，卡片上不重複顯示 */
export const BASIC_EQUIPMENT: Equipment[] = ["scale", "grinder", "gooseneck_kettle"];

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
