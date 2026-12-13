"use client";

import type { FeedbackIssue, Recipe } from "@/types/recipes";
import { useTranslations } from "next-intl";
import { Lightbulb, X } from "lucide-react";
import { useStoredFeedback } from "@/hooks/useStored";
import SupportButton from "./SupportButton";

const ISSUES: FeedbackIssue[] = [
  "sour",
  "bitter",
  "weak",
  "strong",
  "fast",
  "slow",
  "good",
];

/** 通用建議 + 食譜專屬建議（例如 4:6 的調法） */
function Advice({ recipe, issue }: { recipe: Recipe; issue: FeedbackIssue }) {
  const t = useTranslations();
  const tip = recipe.feedbackTips?.[issue];
  return (
    <div className="space-y-2 text-left text-sm leading-relaxed">
      <p className="text-zinc-200">{t(`Feedback.advice_${issue}`)}</p>
      {tip && <p className="text-amber-300/90">{t(tip)}</p>}
      {issue !== "good" && (
        <p className="text-xs text-zinc-500">{t("Feedback.one_change")}</p>
      )}
    </div>
  );
}

/** 沖完後：選擇這杯的感覺，顯示調整建議並記住 */
export function FeedbackPicker({ recipe }: { recipe: Recipe }) {
  const t = useTranslations("Feedback");
  const tFooter = useTranslations("Footer");
  const [issue, setIssue] = useStoredFeedback(recipe.id);

  return (
    <div className="mt-8 w-full">
      <p className="mb-3 text-sm font-bold text-zinc-300">{t("title")}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {ISSUES.map((item) => (
          <button
            key={item}
            onClick={() => setIssue(item)}
            aria-pressed={issue === item}
            className={`rounded-full border px-3.5 py-2 text-sm font-semibold transition-all active:scale-95 ${
              issue === item
                ? item === "good"
                  ? "border-green-500 bg-green-500 text-zinc-950"
                  : "border-amber-500 bg-amber-500 text-zinc-950"
                : "border-white/10 text-zinc-300 hover:border-white/20"
            }`}
          >
            {t(`issue_${item}`)}
          </button>
        ))}
      </div>
      {issue && (
        <div className="mt-4 rounded-2xl border border-white/[0.08] bg-zinc-900/70 p-4">
          <Advice recipe={recipe} issue={issue} />
        </div>
      )}

      {/* 沖完一杯是最自然的感謝時機：輕量邀請，不用彈窗 */}
      <div className="mt-6 flex flex-col items-center gap-3 border-t border-white/5 pt-5">
        <p className="max-w-xs text-xs leading-relaxed text-zinc-500">
          {tFooter("done_blurb")}
        </p>
        <SupportButton size="sm" />
      </div>
    </div>
  );
}

/** 準備頁：提醒上次的回饋與調整方向 */
export function FeedbackReminder({ recipe }: { recipe: Recipe }) {
  const t = useTranslations("Feedback");
  const [issue, setIssue] = useStoredFeedback(recipe.id);
  if (!issue) return null;

  return (
    <div
      className={`relative mt-6 rounded-2xl border p-4 pr-11 ${
        issue === "good"
          ? "border-green-500/20 bg-green-500/5"
          : "border-amber-500/20 bg-amber-500/5"
      }`}
    >
      <p className="mb-2 flex items-center gap-2 text-sm font-bold text-white">
        <Lightbulb
          size={15}
          className={issue === "good" ? "text-green-400" : "text-amber-400"}
        />
        {t("last_time", { issue: t(`issue_${issue}`) })}
      </p>
      <Advice recipe={recipe} issue={issue} />
      <button
        onClick={() => setIssue(null)}
        aria-label={t("dismiss")}
        className="absolute top-0 right-0 flex h-11 w-11 items-center justify-center rounded-full text-zinc-500 hover:bg-white/5 hover:text-white"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
