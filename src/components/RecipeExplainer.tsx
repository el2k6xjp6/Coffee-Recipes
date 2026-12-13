import { ExternalLink } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Recipe } from "@/types/recipes";

type Section = { h: string; p: string };
type Source = { label: string; url: string };

/**
 * 食譜頁的深入解說（伺服器元件）。
 * 文字放在翻譯檔的 Explainer.<key>，不會被送到瀏覽器的翻譯 payload，
 * 但完整出現在靜態 HTML 裡，搜尋引擎讀得到。
 */
export default async function RecipeExplainer({
  recipe,
  locale,
}: {
  recipe: Recipe;
  locale: string;
}) {
  if (!recipe.explainerKey) return null;
  const t = await getTranslations({ locale, namespace: "Explainer" });
  const key = recipe.explainerKey;
  const sections = t.raw(`${key}.sections`) as Section[];
  const sources = t.raw(`${key}.sources`) as Source[];

  return (
    <article className="mt-12" aria-labelledby="explainer-title">
      <h2 id="explainer-title" className="text-2xl font-black tracking-tight">
        {t(`${key}.title`)}
      </h2>
      <p className="mt-4 leading-relaxed text-zinc-300">{t(`${key}.intro`)}</p>

      {sections.map((section) => (
        <section key={section.h} className="mt-8">
          <h3 className="text-lg font-black text-white">{section.h}</h3>
          <p className="mt-2 leading-relaxed text-zinc-400">{section.p}</p>
        </section>
      ))}

      <section className="mt-8 border-t border-white/5 pt-6">
        <h3 className="text-sm font-bold text-zinc-500">
          {t("sources_title")}
        </h3>
        <ul className="mt-3 space-y-2">
          {sources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline"
              >
                {source.label}
                <ExternalLink size={12} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
