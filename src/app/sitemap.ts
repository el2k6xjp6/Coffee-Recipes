import { MetadataRoute } from "next";
import { recipes } from "@/data/recipes";
import { brewGuides } from "@/data/methods";
import { locales } from "@/i18n/config";
import { BASE_URL } from "@/utils/seo";

/**
 * lastModified 使用實際的內容更新日期，而不是「現在」：
 * Google 發現 lastmod 不可信時會直接忽略它。
 */

// 純靜態輸出：建置時產生
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // 首頁的更新日期 = 最近一次更新的食譜
  const homeUpdatedAt = recipes
    .map((r) => r.updatedAt)
    .sort()
    .at(-1)!;

  // 每個網址都標註各語言版本（hreflang）
  const alternates = (path: string) => ({
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${path}`])),
      "x-default": `${BASE_URL}/en${path}`,
    },
  });

  const homeEntries: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${BASE_URL}/${locale}`,
    lastModified: homeUpdatedAt,
    changeFrequency: "weekly",
    priority: 1,
    alternates: alternates(""),
  }));

  const recipeEntries: MetadataRoute.Sitemap = recipes.flatMap((recipe) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}/recipe/${recipe.id}`,
      lastModified: recipe.updatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
      alternates: alternates(`/recipe/${recipe.id}`),
    })),
  );

  const guideEntries: MetadataRoute.Sitemap = brewGuides.flatMap((guide) =>
    locales.map((locale) => ({
      url: `${BASE_URL}/${locale}/brew/${guide.slug}`,
      lastModified: homeUpdatedAt,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: alternates(`/brew/${guide.slug}`),
    })),
  );

  return [...homeEntries, ...guideEntries, ...recipeEntries];
}
