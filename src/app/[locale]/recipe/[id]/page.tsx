import { recipes } from "@/data/recipes";
import { notFound } from "next/navigation";
import RecipeSession from "@/components/RecipeSession";
import { generateRecipeJsonLd } from "@/utils/seo";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getTotalWater } from "@/utils/recipe";
const baseUrl = "https://coffee.el2k6xjp6.com";

export async function generateStaticParams() {
  return recipes.map((recipe) => ({ id: recipe.id }));
}

type Props = {
  params: Promise<{ id: string; locale: string }>;
  searchParams: Promise<{ coffee?: string }>;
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

export default async function RecipeDetailPage({
  params,
  searchParams,
}: Props) {
  const { id, locale } = await params;
  const { coffee } = await searchParams;

  // 1. 尋找對應的配方
  const recipe = recipes.find((r) => r.id === id);
  if (!recipe) notFound();

  const jsonLd = generateRecipeJsonLd(recipe, locale);

  // 2. 取得初始粉量（優先從 URL 拿，沒有則用預設）
  const initialCoffee = coffee ? Number(coffee) : recipe.defaultCoffee;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <RecipeSession recipe={recipe} initialCoffee={initialCoffee} />
    </>
  );
}
