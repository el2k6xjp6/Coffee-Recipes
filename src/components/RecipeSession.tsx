"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { Recipe } from "@/types/recipes";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  Heart,
  Info,
  Minus,
  Play,
  Plus,
} from "lucide-react";
import { BREW_STEP_TYPES, SWITCH_STATUS } from "@/constants/recipes";
import {
  buildFourSix,
  formatTime,
  getIce,
  getRelatedRecipes,
  getSecondaryTemp,
  getTotalTime,
  getTotalWater,
  scaleWater,
  type FourSixStrength,
  type FourSixTaste,
} from "@/utils/recipe";

/** 讀取網址的 ?coffee= 參數；伺服器渲染時回傳 null */
const noopSubscribe = () => () => {};
function useUrlCoffee() {
  const raw = useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get("coffee"),
    () => null,
  );
  return raw === null ? null : Number(raw);
}

const FOUR_SIX_TASTE_KEY = "coffee-timer:46:taste";
const FOUR_SIX_STRENGTH_KEY = "coffee-timer:46:strength";
import BrewTimer from "./BrewTimer";
import SiteHeader from "./SiteHeader";
import Footer from "./Footer";
import ShareButton from "./ShareButton";
import GrindGuide from "./GrindGuide";
import { getGuideForMethod } from "@/data/methods";
import NoScaleGuide from "./NoScaleGuide";
import RecipeCard from "./RecipeCard";
import { recipes } from "@/data/recipes";
import { FeedbackReminder } from "./BrewFeedback";
import {
  useFavorites,
  useStoredDose,
  useStoredRaw,
  writeStored,
} from "@/hooks/useStored";
import FourSixOptions, { STRENGTHS, TASTES } from "./FourSixOptions";

const MIN_COFFEE = 5;
const MAX_COFFEE = 60;

export default function RecipeSession({
  recipe,
  explainer,
}: {
  recipe: Recipe;
  /** 伺服器端渲染的深入解說（可選） */
  explainer?: React.ReactNode;
}) {
  const t = useTranslations();
  const tR = useTranslations("Recipe");
  const tMethods = useTranslations("Methods");
  const tEquipment = useTranslations("Equipment");
  const tTimer = useTranslations("Timer");

  const [storedDose, setStoredDose] = useStoredDose(recipe.id);

  // 4:6 的風味 / 濃度選項（選擇會記住），步驟依選項重新產生
  const tasteRaw = useStoredRaw(FOUR_SIX_TASTE_KEY);
  const strengthRaw = useStoredRaw(FOUR_SIX_STRENGTH_KEY);
  const taste: FourSixTaste = TASTES.includes(tasteRaw as FourSixTaste)
    ? (tasteRaw as FourSixTaste)
    : "balanced";
  const strength: FourSixStrength = STRENGTHS.includes(
    strengthRaw as FourSixStrength,
  )
    ? (strengthRaw as FourSixStrength)
    : "standard";
  const brew = recipe.fourSixOptions
    ? buildFourSix(recipe, taste, strength)
    : recipe;
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.has(recipe.id);
  const [brewing, setBrewing] = useState(false);
  const guide = getGuideForMethod(recipe.method);

  // 粉量優先順序：網址參數 → 上次用的 → 食譜預設
  const clampDose = (n: number | null) =>
    n !== null && Number.isFinite(n) && n >= MIN_COFFEE
      ? Math.min(n, MAX_COFFEE)
      : null;
  // 網址上的 ?coffee=（分享連結用）在瀏覽器讀取，頁面才能靜態產生
  const urlCoffee = useUrlCoffee();
  const [urlDoseCleared, setUrlDoseCleared] = useState(false);
  const urlDose = urlDoseCleared ? null : clampDose(urlCoffee);
  const coffee = urlDose ?? clampDose(storedDose) ?? recipe.defaultCoffee;

  // 連點 +/- 時，畫面還沒重繪就會再次觸發；用 ref 記住最新值才不會漏掉一次
  const latestDose = useRef(coffee);
  useEffect(() => {
    latestDose.current = coffee;
  }, [coffee]);

  if (brewing) {
    return (
      <BrewTimer
        recipe={brew}
        coffee={coffee}
        onExit={() => setBrewing(false)}
      />
    );
  }

  const changeCoffee = (next: number) => {
    const value = Math.min(MAX_COFFEE, Math.max(MIN_COFFEE, Math.round(next)));
    latestDose.current = value;
    setUrlDoseCleared(true); // 使用者手動調整後，以記住的值為準
    setStoredDose(value === recipe.defaultCoffee ? null : value);
  };
  const stepCoffee = (delta: number) =>
    changeCoffee(latestDose.current + delta);

  const totalWater = getTotalWater(recipe, coffee);
  const secondaryTemp = getSecondaryTemp(recipe);
  const ice = getIce(recipe, coffee);

  const prepItems = [
    tR("prep_grind", { coffee, grind: t(recipe.grindSize) }),
    ...(recipe.heatOnStove ? [] : [tR("prep_heat", { temp: recipe.temp })]),
    ...(ice ? [tR("prep_ice", { ice })] : []),
    ...(secondaryTemp ? [tR("prep_second_temp", { temp: secondaryTemp })] : []),
    tR("prep_scale"),
    ...(recipe.prepNoteKeys ?? []).map((key) => t(key)),
  ];

  const stats = [
    {
      label: tR("water"),
      value: ice ? `${totalWater}g + ${tR("ice")} ${ice}g` : `${totalWater}g`,
    },
    {
      label: tR("temp"),
      value: secondaryTemp
        ? `${recipe.temp}° / ${secondaryTemp}°`
        : `${recipe.temp}°C`,
    },
    { label: tR("grind"), value: t(recipe.grindSize) },
    { label: tR("total_time"), value: formatTime(getTotalTime(brew)) },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 pb-32 text-white">
      <SiteHeader />

      <main className="mx-auto max-w-2xl px-5">
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-white"
        >
          <ArrowLeft size={14} />
          {tR("back")}
        </Link>

        {/* 標題 */}
        <header className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {guide ? (
                <Link
                  href={`/brew/${guide.slug}`}
                  className="relative rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold tracking-widest text-amber-400 uppercase transition-colors after:absolute after:inset-x-0 after:-inset-y-3 hover:bg-amber-500/20"
                >
                  {tMethods(recipe.method)} ›
                </Link>
              ) : (
                <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold tracking-widest text-amber-400 uppercase">
                  {tMethods(recipe.method)}
                </span>
              )}
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                  recipe.difficulty === "beginner"
                    ? "bg-green-500/10 text-green-400"
                    : recipe.difficulty === "advanced"
                      ? "bg-red-500/10 text-red-400"
                      : "bg-white/5 text-zinc-400"
                }`}
              >
                {tR(`difficulty_${recipe.difficulty}`)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ShareButton
                title={t(recipe.nameKey)}
                coffee={coffee}
                defaultCoffee={recipe.defaultCoffee}
              />
              <button
                type="button"
                onClick={() => toggleFavorite(recipe.id)}
                aria-pressed={isFavorite}
                aria-label={tR(isFavorite ? "favorite_remove" : "favorite_add")}
                className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/10 transition-colors active:scale-90 ${
                  isFavorite
                    ? "text-rose-400"
                    : "text-zinc-500 hover:text-white"
                }`}
              >
                <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
              </button>
            </div>
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">
            {t(recipe.nameKey)}
          </h1>
          <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-500">
            <span>by {recipe.author}</span>
            {recipe.sourceUrl && (
              <a
                href={recipe.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-zinc-400 underline-offset-4 hover:text-white hover:underline"
              >
                {tR("source")}
                <ExternalLink size={12} />
              </a>
            )}
          </p>
          <p className="mt-4 leading-relaxed text-zinc-300">
            {t(recipe.descriptionKey)}
          </p>
          {recipe.needsReview && (
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-white/[0.03] px-3 py-2 text-xs text-zinc-500">
              <Info size={14} className="mt-px shrink-0" />
              {tR("needs_review")}
            </p>
          )}
          <FeedbackReminder recipe={recipe} />
        </header>

        {/* 粉量調整 + 參數 */}
        <section className="mt-8 rounded-3xl border border-white/[0.08] bg-zinc-900/50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-zinc-400">
              {tR("dose")}
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => stepCoffee(-1)}
                aria-label={tR("decrease")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:bg-white/5 active:scale-95"
              >
                <Minus size={16} />
              </button>
              <label className="flex items-baseline gap-1">
                <input
                  type="number"
                  inputMode="numeric"
                  min={MIN_COFFEE}
                  max={MAX_COFFEE}
                  value={coffee}
                  onChange={(e) =>
                    changeCoffee(Number(e.target.value) || MIN_COFFEE)
                  }
                  aria-label={tR("dose")}
                  className="h-11 w-14 bg-transparent text-center text-3xl font-black tabular-nums focus:outline-none focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-amber-400"
                />
                <span className="text-sm font-bold text-zinc-500">g</span>
              </label>
              <button
                onClick={() => stepCoffee(1)}
                aria-label={tR("increase")}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition-colors hover:bg-white/5 active:scale-95"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
          {coffee !== recipe.defaultCoffee && (
            <button
              onClick={() => changeCoffee(recipe.defaultCoffee)}
              className="mt-2 ml-auto block text-xs text-zinc-500 underline-offset-4 hover:text-white hover:underline"
            >
              {tR("reset_dose", { dose: recipe.defaultCoffee })}
            </button>
          )}
          <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl bg-white/[0.03] px-3 py-3"
              >
                <dt className="text-[11px] font-semibold text-zinc-500">
                  {label}
                </dt>
                <dd className="mt-1 text-base font-bold text-white tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {recipe.fourSixOptions && (
          <FourSixOptions
            taste={taste}
            strength={strength}
            onTaste={(v) =>
              writeStored(FOUR_SIX_TASTE_KEY, v === "balanced" ? null : v)
            }
            onStrength={(v) =>
              writeStored(FOUR_SIX_STRENGTH_KEY, v === "standard" ? null : v)
            }
          />
        )}

        {/* 所需器具 */}
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-black">{tR("equipment")}</h2>
          <ul className="flex flex-wrap gap-2">
            {recipe.equipment.map((item) => (
              <li
                key={item}
                className={`rounded-full border px-3 py-1.5 text-sm ${
                  item === "temp_kettle"
                    ? "border-orange-500/30 bg-orange-500/10 text-orange-300"
                    : "border-white/10 text-zinc-300"
                }`}
              >
                {tEquipment(item)}
              </li>
            ))}
            {recipe.optionalEquipment?.map((item) => (
              <li
                key={item}
                className="rounded-full border border-dashed border-white/10 px-3 py-1.5 text-sm text-zinc-500"
              >
                {tEquipment(item)} · {tR("optional")}
              </li>
            ))}
          </ul>
        </section>

        <GrindGuide recipe={recipe} />

        {/* 開始之前 */}
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-black">{tR("prepare_title")}</h2>
          <ul className="space-y-2">
            {prepItems.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-zinc-300"
              >
                <Check size={16} className="mt-0.5 shrink-0 text-amber-400" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-sm text-amber-200/90">
            {tR("prep_weight")}
          </p>
          <NoScaleGuide currentId={recipe.id} />
        </section>

        {/* 步驟總覽 */}
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-black">{tR("steps_title")}</h2>
          <ol className="relative space-y-1 border-l border-white/10 pl-5">
            {brew.steps.map((step, i) => {
              const water = scaleWater(recipe, step.targetWater, coffee);
              const prevWater =
                i > 0
                  ? scaleWater(recipe, brew.steps[i - 1].targetWater, coffee)
                  : 0;
              const delta = water - prevWater;
              const typeKey =
                step.type === BREW_STEP_TYPES.BLOOM
                  ? "type_bloom"
                  : step.type === BREW_STEP_TYPES.WAIT
                    ? "type_wait"
                    : "type_pour";
              return (
                <li
                  key={i}
                  id={`step-${i}`}
                  className="relative scroll-mt-20 py-2.5"
                >
                  <span className="absolute top-4 -left-[25px] h-2 w-2 rounded-full bg-zinc-600" />
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-zinc-500">
                        <span className="font-mono tabular-nums">
                          {formatTime(step.startAt)}
                          {step.pourUntil !== undefined &&
                            `–${formatTime(step.pourUntil)}`}
                        </span>
                        {" · "}
                        {tTimer(typeKey)}
                        {step.temp && step.temp !== recipe.temp && (
                          <span className="text-cyan-400">
                            {" "}
                            · {step.temp}°C
                          </span>
                        )}
                        {step.switch && (
                          <span
                            className={
                              step.switch === SWITCH_STATUS.OPEN
                                ? "text-green-400"
                                : "text-orange-400"
                            }
                          >
                            {" · "}
                            {t(
                              step.switch === SWITCH_STATUS.OPEN
                                ? "common.switch_open"
                                : "common.switch_closed",
                            )}
                          </span>
                        )}
                      </p>
                      <p className="mt-0.5 text-sm text-zinc-200">
                        {t(step.noteKey)}
                      </p>
                    </div>
                    <p className="shrink-0 text-right tabular-nums">
                      <span className="text-base font-bold text-white">
                        {water}g
                      </span>
                      {delta > 0 && step.type !== BREW_STEP_TYPES.WAIT && (
                        <span className="block text-xs text-amber-400">
                          +{delta}g
                        </span>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
        {explainer}

        {/* 相關食譜：內部連結，讓使用者和爬蟲都能繼續瀏覽 */}
        <section className="mt-12" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-4 text-lg font-black">
            {tR("related_title")}
          </h2>
          <div className="grid gap-4">
            {getRelatedRecipes(recipe, recipes).map((related) => (
              <RecipeCard
                key={related.id}
                recipe={related}
                isFavorite={favorites.has(related.id)}
                onToggleFavorite={() => toggleFavorite(related.id)}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* 固定在底部的開始按鈕 */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/5 bg-zinc-950/90 px-5 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center gap-4">
          <div className="hidden text-sm text-zinc-400 sm:block">
            <span className="font-bold text-white tabular-nums">{coffee}g</span>{" "}
            · <span className="tabular-nums">{totalWater}g</span> ·{" "}
            <span className="tabular-nums">{recipe.temp}°C</span>
          </div>
          <button
            onClick={() => setBrewing(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white py-4 text-base font-black text-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.1)] transition-transform active:scale-[0.98]"
          >
            <Play size={18} fill="currentColor" />
            {tR("start")}
          </button>
        </div>
      </div>
    </div>
  );
}
