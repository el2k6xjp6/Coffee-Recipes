import { recipes } from "@/data/recipes";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { generateWebSiteJsonLd } from "@/utils/seo";
import Footer from "@/components/Footer";
import RecipeExplorer from "@/components/RecipeExplorer";
import SiteHeader from "@/components/SiteHeader";
import { BookOpen, ChevronRight, Scale, Timer } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { brewGuides } from "@/data/methods";

export default async function IndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = await generateWebSiteJsonLd(locale);
  const t = await getTranslations("Index");
  const tGuide = await getTranslations("BrewGuide");
  const tFeedback = await getTranslations("Feedback");

  const howSteps = [
    { icon: BookOpen, title: t("how_1_title"), desc: t("how_1_desc") },
    { icon: Scale, title: t("how_2_title"), desc: t("how_2_desc") },
    { icon: Timer, title: t("how_3_title"), desc: t("how_3_desc") },
  ];

  return (
    <div className="relative flex min-h-screen flex-col bg-zinc-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),transparent_60%)]" />

      <SiteHeader />

      <main className="relative mx-auto w-full max-w-6xl flex-1 px-5">
        {/* Hero */}
        <section className="pt-16 pb-12 text-center sm:pt-24">
          <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
            {t("title")}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400 sm:text-lg">
            {t("tagline")}
          </p>
          <a
            href="#recipes"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-zinc-950 transition-transform hover:scale-105"
          >
            {t("browse")}
          </a>
        </section>

        {/* 怎麼使用 */}
        <section aria-labelledby="how-title" className="pb-16">
          <h2
            id="how-title"
            className="mb-6 text-center text-xs font-bold tracking-[0.25em] text-zinc-500 uppercase"
          >
            {t("how_title")}
          </h2>
          <ol className="grid gap-3 sm:grid-cols-3">
            {howSteps.map(({ icon: Icon, title, desc }, i) => (
              <li
                key={title}
                className="flex gap-4 rounded-2xl border border-white/5 bg-white/[0.02] p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                  <Icon size={18} />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">
                    <span className="mr-1.5 text-zinc-600 tabular-nums">
                      {i + 1}.
                    </span>
                    {title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                    {desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 沖完調整：最有特色的功能，放到明面上 */}
        <section aria-labelledby="tune-title" className="pb-16">
          <div className="rounded-3xl border border-amber-500/20 bg-amber-500/[0.04] p-6 sm:p-8">
            <h2 id="tune-title" className="text-2xl font-black tracking-tight">
              {t("tune_title")}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              {t("tune_desc")}
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-hidden="true">
              {["sour", "bitter", "weak", "strong", "fast", "slow", "good"].map(
                (issue) => (
                  <li
                    key={issue}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      issue === "sour"
                        ? "border-amber-500 bg-amber-500 text-zinc-950"
                        : "border-white/10 text-zinc-400"
                    }`}
                  >
                    {tFeedback(`issue_${issue}`)}
                  </li>
                ),
              )}
            </ul>
            <p className="mt-4 rounded-2xl border border-white/[0.08] bg-zinc-900/70 p-4 text-sm leading-relaxed text-zinc-200">
              <span className="mr-2 text-xs font-bold text-amber-400">
                {t("tune_example")}
              </span>
              {tFeedback("advice_sour")}
            </p>
          </div>
        </section>

        {/* 食譜 */}
        <section
          id="recipes"
          aria-labelledby="recipes-title"
          className="scroll-mt-20 pb-20"
        >
          <div className="mb-5 flex items-baseline justify-between">
            <h2
              id="recipes-title"
              className="text-2xl font-black tracking-tight"
            >
              {t("recipes_title")}
            </h2>
            <span className="text-sm text-zinc-500">
              {t("recipe_count", { count: recipes.length })}
            </span>
          </div>
          <RecipeExplorer recipes={recipes} />
        </section>

        {/* 沖法指南：每個器具的介紹頁 */}
        <section aria-labelledby="guides-title" className="pb-20">
          <h2 id="guides-title" className="text-2xl font-black tracking-tight">
            {tGuide("all_guides")}
          </h2>
          <p className="mt-1 mb-5 text-sm text-zinc-500">
            {tGuide("guides_intro")}
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {brewGuides.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={`/brew/${guide.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-zinc-900/50 px-4 py-3.5 text-sm font-bold text-zinc-200 transition-colors hover:border-amber-500/30 hover:text-white"
                >
                  {tGuide(`${guide.slug}.short`)}
                  <ChevronRight size={16} className="text-zinc-600" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
}
