import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ChevronRight, ExternalLink, Lightbulb } from "lucide-react";
import { locales } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { brewGuides } from "@/data/methods";
import { recipes } from "@/data/recipes";
import { DIFFICULTY_RANK } from "@/utils/recipe";
import { BASE_URL } from "@/utils/seo";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import RecipeGrid from "@/components/RecipeGrid";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    brewGuides.map((guide) => ({ locale, slug: guide.slug })),
  );
}

const findGuide = (slug: string) => brewGuides.find((g) => g.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const guide = findGuide(slug);
  if (!guide) return {};
  const t = await getTranslations({ locale, namespace: `BrewGuide.${slug}` });
  const path = `/brew/${slug}`;
  return {
    title: t("title"),
    description: t("intro"),
    alternates: {
      canonical: `${BASE_URL}/${locale}${path}`,
      languages: {
        en: `${BASE_URL}/en${path}`,
        "zh-TW": `${BASE_URL}/zh-TW${path}`,
        "x-default": `${BASE_URL}/en${path}`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("intro"),
      url: `${BASE_URL}/${locale}${path}`,
      siteName: "Coffee Brew Timer",
      type: "article",
    },
  };
}

export default async function BrewGuidePage({ params }: Props) {
  const { locale, slug } = await params;
  const guide = findGuide(slug);
  if (!guide) notFound();
  setRequestLocale(locale);

  const t = await getTranslations();
  const g = (key: string) => t(`BrewGuide.${slug}.${key}`);
  const tips = t.raw(`BrewGuide.${slug}.tips`) as string[];

  const guideRecipes = recipes
    .filter((r) => guide.methods.includes(r.method))
    .sort(
      (a, b) => DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty],
    );

  // 參考資料：食譜原始出處 + 額外資料，去除重複
  const references = [
    ...guideRecipes
      .filter((r) => r.sourceUrl)
      .map((r) => ({
        label: `${t(r.nameKey)} – ${r.author}`,
        url: r.sourceUrl!,
      })),
    ...(guide.references ?? []),
  ].filter((ref, i, all) => all.findIndex((x) => x.url === ref.url) === i);

  const pageUrl = `${BASE_URL}/${locale}/brew/${slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: t("Index.title"),
          item: `${BASE_URL}/${locale}`,
        },
        { "@type": "ListItem", position: 2, name: g("title"), item: pageUrl },
      ],
    },
    {
      // 食譜清單：讓 Google 理解這頁是這個沖法的食譜集合
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: g("title"),
      itemListElement: guideRecipes.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${BASE_URL}/${locale}/recipe/${r.id}`,
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-20">
        {/* 麵包屑 */}
        <nav
          aria-label="breadcrumb"
          className="mt-6 flex items-center gap-1 text-sm text-zinc-500"
        >
          <Link
            href="/"
            className="inline-flex min-h-11 min-w-11 items-center hover:text-white"
          >
            {t("BrewGuide.breadcrumb_home")}
          </Link>
          <ChevronRight size={14} />
          <span className="text-zinc-300">{g("short")}</span>
        </nav>

        <header className="mt-6">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
            {g("title")}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-zinc-300">
            {g("intro")}
          </p>
        </header>

        {/* 口感、適合誰、器具 */}
        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-4">
            <dt className="text-xs font-semibold text-zinc-500">
              {t("BrewGuide.taste")}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-zinc-200">
              {g("taste")}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-4">
            <dt className="text-xs font-semibold text-zinc-500">
              {t("BrewGuide.best_for")}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-zinc-200">
              {g("best_for")}
            </dd>
          </div>
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-4">
            <dt className="text-xs font-semibold text-zinc-500">
              {t("BrewGuide.gear")}
            </dt>
            <dd className="mt-1 text-sm leading-relaxed text-zinc-200">
              {guide.gear.map((item) => t(`Equipment.${item}`)).join("、")}
            </dd>
          </div>
        </dl>

        {/* 重點技巧 */}
        <section className="mt-10" aria-labelledby="tips-title">
          <h2 id="tips-title" className="mb-3 text-xl font-black">
            {t("BrewGuide.tips")}
          </h2>
          <ul className="space-y-2">
            {tips.map((tip) => (
              <li
                key={tip}
                className="flex gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <Lightbulb
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-400"
                />
                {tip}
              </li>
            ))}
          </ul>
        </section>

        {/* 食譜 */}
        <section className="mt-10" aria-labelledby="recipes-title">
          <h2 id="recipes-title" className="mb-4 text-xl font-black">
            {t("BrewGuide.recipes")} · {guideRecipes.length}
          </h2>
          <RecipeGrid recipes={guideRecipes} />
        </section>

        {/* 購買推薦（有連結時才顯示，並附揭露聲明） */}
        {guide.buyLinks && guide.buyLinks.length > 0 && (
          <section className="mt-10" aria-labelledby="buy-title">
            <h2 id="buy-title" className="mb-3 text-xl font-black">
              {t("BrewGuide.buy")}
            </h2>
            <ul className="space-y-2">
              {guide.buyLinks.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm text-amber-300 hover:underline"
                  >
                    {link.label} <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-zinc-500">
              {t("BrewGuide.disclosure")}
            </p>
          </section>
        )}

        {/* 參考資料 */}
        {references.length > 0 && (
          <section className="mt-10" aria-labelledby="refs-title">
            <h2 id="refs-title" className="mb-3 text-xl font-black">
              {t("BrewGuide.references")}
            </h2>
            <ul className="space-y-2">
              {references.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline"
                  >
                    {ref.label} <ExternalLink size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
