import { getTranslations } from "next-intl/server";
import type { Recipe } from "@/types/recipes";
import {
  formatTime,
  getIce,
  getTotalTime,
  getTotalWater,
} from "@/utils/recipe";

export const BASE_URL = "https://coffee.el2k6xjp6.com";

/** 秒數 → ISO 8601 duration，例如 210 → "PT3M30S" */
const toIsoDuration = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `PT${m ? `${m}M` : ""}${s ? `${s}S` : ""}` || "PT0S";
};

/**
 * 食譜的 JSON-LD（schema.org/Recipe）
 * Google 食譜複合式搜尋結果必填：name、image
 */
export async function generateRecipeJsonLd(recipe: Recipe, locale: string) {
  const t = await getTranslations({ locale });
  const url = `${BASE_URL}/${locale}/recipe/${recipe.id}`;
  const water = getTotalWater(recipe);
  const ice = getIce(recipe);

  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: t(recipe.nameKey),
    description: t(recipe.descriptionKey),
    image: [`${url}/opengraph-image`],
    url,
    inLanguage: locale,
    // 「Classic」是通用配方，不是真實人物
    ...(recipe.author !== "Classic" && {
      author: { "@type": "Person", name: recipe.author },
    }),
    ...(recipe.sourceUrl && { isBasedOn: recipe.sourceUrl }),
    dateModified: recipe.updatedAt,
    recipeCategory: t("Seo.category"),
    keywords: [t(`Methods.${recipe.method}`), recipe.author, t("Seo.keyword")]
      .filter((k) => k !== "Classic")
      .join(", "),
    recipeYield: t("Seo.yield"),
    prepTime: "PT5M",
    cookTime: toIsoDuration(getTotalTime(recipe)),
    totalTime: toIsoDuration(getTotalTime(recipe) + 300),
    recipeIngredient: [
      t("Seo.ingredient_coffee", {
        coffee: recipe.defaultCoffee,
        grind: t(recipe.grindSize),
      }),
      t("Seo.ingredient_water", { water, temp: recipe.temp }),
      ...(ice ? [t("Seo.ingredient_ice", { ice })] : []),
    ],
    tool: recipe.equipment.map((item) => ({
      "@type": "HowToTool",
      name: t(`Equipment.${item}`),
    })),
    recipeInstructions: recipe.steps.map((step, i) => {
      const prev = i > 0 ? recipe.steps[i - 1].targetWater : 0;
      const note = t(step.noteKey);
      const time = formatTime(step.startAt);
      return {
        "@type": "HowToStep",
        name: note,
        text:
          step.targetWater > prev && step.type !== "wait"
            ? t("Seo.step_pour", { time, note, water: step.targetWater })
            : t("Seo.step_other", { time, note }),
        url: `${url}#step-${i}`,
      };
    }),
  };
}

/** 食譜頁的麵包屑：首頁 › 食譜名稱 */
export async function generateBreadcrumbJsonLd(recipe: Recipe, locale: string) {
  const t = await getTranslations({ locale });
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: t("Index.title"),
        item: `${BASE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: t(recipe.nameKey),
        item: `${BASE_URL}/${locale}/recipe/${recipe.id}`,
      },
    ],
  };
}

/** 首頁的 JSON-LD（不宣告 SearchAction：本站沒有搜尋頁） */
export async function generateWebSiteJsonLd(locale: string) {
  const t = await getTranslations({ locale });
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: t("Index.title"),
    alternateName: "Coffee Brew Timer",
    url: `${BASE_URL}/${locale}`,
    description: t("Index.tagline"),
    inLanguage: locale,
  };
}
