"use client";

import type { BrewMethod, Recipe } from "@/types/recipes";
import { useTranslations } from "next-intl";
import { ExternalLink, Star } from "lucide-react";
import { grinders, type GrindCategory, type GrinderId } from "@/data/grinders";
import { useStoredRaw, writeStored } from "@/hooks/useStored";

const GRINDER_KEY = "coffee-timer:grinder";

/** 食譜器具 → 對照表裡的沖煮方式 */
const CATEGORY_BY_METHOD: Record<BrewMethod, GrindCategory> = {
  V60: "pour_over",
  "Kalita Wave": "pour_over",
  Origami: "pour_over",
  Chemex: "pour_over",
  "V60 Switch": "pour_over", // 混合式，以注水為主
  "Switch / Clever": "steep_release",
  Aeropress: "aeropress",
  "French Press": "french_press",
  "Moka Pot": "moka",
  Siphon: "siphon",
};

/** 依食譜研磨度，提示從範圍的哪一端開始 */
const hintKey = (grindSize: string) => {
  if (grindSize.endsWith("Fine")) return "hint_fine";
  if (grindSize.endsWith("Coarse")) return "hint_coarse";
  return "hint_middle";
};

export default function GrindGuide({ recipe }: { recipe: Recipe }) {
  const t = useTranslations("Grinder");
  const selectedId = useStoredRaw(GRINDER_KEY) as GrinderId | null;
  const grinder = grinders.find((g) => g.id === selectedId) ?? null;

  const category = CATEGORY_BY_METHOD[recipe.method];
  const recipeSetting = grinder
    ? recipe.grinderSettings?.find((s) => s.grinder === grinder.id)
    : undefined;
  const unitLabel = grinder ? t(`unit_${grinder.unit}`) : "";

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-black">{t("title")}</h2>
      <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-4">
        <label className="flex items-center justify-between gap-3 text-sm">
          <span className="font-semibold text-zinc-400">
            {t("select_label")}
          </span>
          <select
            value={grinder?.id ?? ""}
            onChange={(e) => writeStored(GRINDER_KEY, e.target.value || null)}
            className="min-h-11 min-w-0 rounded-xl border border-white/10 bg-zinc-950 px-3 text-sm font-semibold text-white focus:border-amber-500 focus:outline-none"
          >
            <option value="">{t("select_placeholder")}</option>
            {grinders.map((g) => (
              <option key={g.id} value={g.id}>
                {g.name}
              </option>
            ))}
          </select>
        </label>

        {grinder ? (
          <div className="mt-4 space-y-3">
            {recipeSetting && (
              <p className="flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2.5 text-sm font-bold text-amber-300">
                <Star size={14} fill="currentColor" />
                {t("recipe_setting", {
                  author: recipe.author,
                  value: `${recipeSetting.value} ${unitLabel}`,
                })}
              </p>
            )}
            <div>
              <p className="text-xs font-semibold text-zinc-500">
                {t("range")}
              </p>
              <p className="mt-0.5 text-2xl font-black text-white tabular-nums">
                {grinder.ranges[category][0]} – {grinder.ranges[category][1]}
                <span className="ml-1.5 text-sm font-bold text-zinc-500">
                  {unitLabel}
                </span>
              </p>
              <p className="mt-1 text-sm text-zinc-400">
                {t(hintKey(recipe.grindSize))}
              </p>
            </div>
            <p className="flex flex-wrap items-center gap-x-2 text-xs leading-relaxed text-zinc-600">
              {t("source_note")}
              <a
                href={grinder.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-0.5 text-zinc-500 hover:text-white"
              >
                Honest Coffee Guide <ExternalLink size={10} />
              </a>
            </p>
          </div>
        ) : (
          <p className="mt-3 text-xs text-zinc-600">{t("not_listed")}</p>
        )}
      </div>
    </section>
  );
}
