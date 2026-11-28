import { recipes } from "@/data/recipes";
import { notFound } from "next/navigation";
import RecipeSession from "@/components/RecipeSession";
import RecipeExplainer from "@/components/RecipeExplainer";
import {
  BASE_URL,
  generateBreadcrumbJsonLd,
  generateRecipeJsonLd,
} from "@/utils/seo";
import { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { RECIPE_NAMESPACES, pickMessages } from "@/i18n/clientMessages";
import { locales } from "@/i18n/config";
import { getTotalWater } from "@/utils/recipe";
const baseUrl = BASE_URL;

// 只允許預先產生的網址，不存在的食譜直接回 404
export const dynamicParams = false;

// 預先產生「語系 × 食譜」所有頁面
export function generateStaticParams() {
  return locales.flatMap((locale) =>
    recipes.map((recipe) => ({ locale, id: recipe.id })),
  );
}

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id, locale } = await params;
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) return {};

  const isZh = locale === "zh-TW";
  const t = await getTranslations({ locale });
  const name = t(recipe.nameKey);
  const water = getTotalWater(recipe);
  // 例：「惡魔手沖（2025 新版）- V60 Switch 食譜」
  const title = isZh
    ? `${name} - ${recipe.method} 食譜與計時器`
    : `${name} - ${recipe.method} Recipe & Timer`;
  const description = isZh
    ? `${t(recipe.descriptionKey)} ${recipe.author} 的配方：咖啡粉 ${recipe.defaultCoffee}g、水 ${water}g、水溫 ${recipe.temp}°C，附逐步計時器。`
    : `${t(recipe.descriptionKey)} ${recipe.author}'s recipe: ${recipe.defaultCoffee}g coffee, ${water}g water at ${recipe.temp}°C, with a step-by-step timer.`;
  const url = `${baseUrl}/${locale}/recipe/${recipe.id}`;

  return {
    title,
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: url,
      languages: {
        en: `${baseUrl}/en/recipe/${recipe.id}`,
        "zh-TW": `${baseUrl}/zh-TW/recipe/${recipe.id}`,
        "x-default": `${baseUrl}/en/recipe/${recipe.id}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Coffee Brew Timer",
      locale: isZh ? "zh_TW" : "en_US",
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

export default async function RecipeDetailPage({ params }: Props) {
  const { id, locale } = await params;
  setRequestLocale(locale); // 讓 next-intl 不讀 headers，頁面才能靜態產生

  // 1. 尋找對應的配方
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) notFound();

  const jsonLd = [
    await generateRecipeJsonLd(recipe, locale),
    await generateBreadcrumbJsonLd(recipe, locale),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 食譜頁需要較多翻譯（計時器、回饋、磨豆機），另外提供 */}
      <NextIntlClientProvider
        messages={pickMessages(await getMessages(), RECIPE_NAMESPACES)}
      >
        <RecipeSession
          recipe={recipe}
          explainer={<RecipeExplainer recipe={recipe} locale={locale} />}
        />
      </NextIntlClientProvider>
    </>
  );
}
