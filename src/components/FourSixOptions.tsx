"use client";

import { useTranslations } from "next-intl";
import {
  STRENGTH_POURS,
  type FourSixStrength,
  type FourSixTaste,
} from "@/utils/recipe";

export const TASTES: FourSixTaste[] = ["sweet", "balanced", "bright"];
export const STRENGTHS: FourSixStrength[] = ["light", "standard", "strong"];

/** 分段切換按鈕 */
function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  render,
}: {
  label: string;
  options: T[];
  value: T;
  onChange: (v: T) => void;
  render: (v: T) => React.ReactNode;
}) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="mb-2 text-xs font-semibold text-zinc-500">{label}</p>
      <div className="grid grid-cols-3 gap-1 rounded-2xl bg-zinc-950 p-1">
        {options.map((option) => (
          <button
            key={option}
            role="radio"
            aria-checked={value === option}
            onClick={() => onChange(option)}
            className={`min-h-11 rounded-xl px-2 text-sm font-bold transition-all ${
              value === option
                ? "bg-amber-500 text-zinc-950"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {render(option)}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function FourSixOptions({
  taste,
  strength,
  onTaste,
  onStrength,
}: {
  taste: FourSixTaste;
  strength: FourSixStrength;
  onTaste: (v: FourSixTaste) => void;
  onStrength: (v: FourSixStrength) => void;
}) {
  const t = useTranslations("FourSix");

  return (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-black">{t("title")}</h2>
      <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-4">
        <Segmented
          label={t("taste")}
          options={TASTES}
          value={taste}
          onChange={onTaste}
          render={(v) => t(`taste_${v}`)}
        />
        <Segmented
          label={t("strength")}
          options={STRENGTHS}
          value={strength}
          onChange={onStrength}
          render={(v) => (
            <span className="flex flex-col items-center leading-tight">
              {t(`strength_${v}`)}
              <span className="text-[11px] font-semibold opacity-70">
                {t("pours", { count: STRENGTH_POURS[v] })}
              </span>
            </span>
          )}
        />
        <p className="text-xs leading-relaxed text-zinc-500">{t("explain")}</p>
      </div>
    </section>
  );
}
