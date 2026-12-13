"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ChevronDown } from "lucide-react";
import { recipes } from "@/data/recipes";

/** 不需要邊倒邊看重量、用量杯量水一次倒入就能做的食譜 */
const NO_SCALE_FRIENDLY = [
  "aeropress-standard",
  "hoffmann-french-press",
  "simple-switch-immersion",
];

export default function NoScaleGuide({ currentId }: { currentId: string }) {
  const t = useTranslations();
  const friendly = recipes.filter(
    (r) => NO_SCALE_FRIENDLY.includes(r.id) && r.id !== currentId,
  );

  return (
    <details className="group mt-3 rounded-xl border border-white/[0.08] bg-zinc-900/50">
      <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold text-zinc-300">
        {t("NoScale.title")}
        <ChevronDown
          size={16}
          className="text-zinc-500 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="space-y-3 px-4 pb-4 text-sm leading-relaxed text-zinc-400">
        <p>{t("NoScale.why")}</p>
        <p>
          <span className="font-semibold text-zinc-200">
            {t("NoScale.water_label")}
          </span>
          {t("NoScale.water")}
        </p>
        <p>
          <span className="font-semibold text-zinc-200">
            {t("NoScale.coffee_label")}
          </span>
          {t("NoScale.coffee")}
        </p>
        <div>
          <p className="font-semibold text-zinc-200">
            {t("NoScale.try_these")}
          </p>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {friendly.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/recipe/${r.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-3 text-xs text-zinc-300 hover:border-amber-500/40 hover:text-white"
                >
                  {t(r.nameKey)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-zinc-500">{t("NoScale.buy")}</p>
      </div>
    </details>
  );
}
