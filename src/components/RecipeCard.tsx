import type { Recipe } from "@/types/recipes";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import {
  ArrowRight,
  Clock,
  Droplets,
  Heart,
  Snowflake,
  Thermometer,
} from "lucide-react";
import {
  BASIC_EQUIPMENT,
  formatTime,
  getIce,
  getSecondaryTemp,
  getTotalTime,
  getTotalWater,
} from "@/utils/recipe";

const DIFFICULTY_STYLE = {
  beginner: "bg-green-500/10 text-green-400",
  intermediate: "bg-white/5 text-zinc-400",
  advanced: "bg-red-500/10 text-red-400",
} as const;

export default function RecipeCard({
  recipe,
  isFavorite,
  onToggleFavorite,
}: {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const t = useTranslations();
  const tMethods = useTranslations("Methods");
  const tEquipment = useTranslations("Equipment");

  const specialEquipment = recipe.equipment.filter(
    (item) => !BASIC_EQUIPMENT.includes(item),
  );
  const secondaryTemp = getSecondaryTemp(recipe);
  const ice = getIce(recipe);

  return (
    <div className="group relative h-full">
      <Link
        href={`/recipe/${recipe.id}`}
        className="flex h-full flex-col rounded-3xl border border-white/[0.08] bg-zinc-900/50 p-6 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-amber-500/30 group-hover:bg-zinc-900"
      >
        {/* 器具類型 + 難度（右側留給收藏按鈕） */}
        <div className="mb-4 flex flex-wrap items-center gap-1.5 pr-12">
          <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold tracking-widest text-amber-400 uppercase">
            {tMethods(recipe.method)}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${DIFFICULTY_STYLE[recipe.difficulty]}`}
          >
            {t(`Recipe.difficulty_${recipe.difficulty}`)}
          </span>
        </div>

        {/* 名稱 + 作者 + 說明 */}
        <h3 className="text-xl leading-snug font-black tracking-tight text-white">
          {t(recipe.nameKey)}
        </h3>
        <p className="mt-1 text-xs text-zinc-500">by {recipe.author}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {t(recipe.descriptionKey)}
        </p>

        {/* 關鍵參數 */}
        <dl className="mt-5 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white/[0.03] py-2.5">
            <dt className="sr-only">{t("Recipe.water")}</dt>
            <dd className="flex items-center justify-center gap-1 text-[13px] font-bold whitespace-nowrap text-zinc-200 tabular-nums">
              <Droplets size={12} className="text-zinc-500" />
              {recipe.defaultCoffee}/{getTotalWater(recipe)}g
              {ice && (
                <Snowflake
                  size={11}
                  className="text-cyan-400"
                  aria-label={`+${ice}g ${t("Recipe.ice")}`}
                />
              )}
            </dd>
          </div>
          <div className="rounded-xl bg-white/[0.03] py-2.5">
            <dt className="sr-only">{t("Recipe.temp")}</dt>
            <dd className="flex items-center justify-center gap-1 text-[13px] font-bold whitespace-nowrap text-zinc-200 tabular-nums">
              <Thermometer size={12} className="text-zinc-500" />
              {recipe.temp}°
              {secondaryTemp && (
                <span className="text-cyan-400">/{secondaryTemp}°</span>
              )}
            </dd>
          </div>
          <div className="rounded-xl bg-white/[0.03] py-2.5">
            <dt className="sr-only">{t("Recipe.total_time")}</dt>
            <dd className="flex items-center justify-center gap-1 text-[13px] font-bold whitespace-nowrap text-zinc-200 tabular-nums">
              <Clock size={12} className="text-zinc-500" />
              {formatTime(getTotalTime(recipe))}
            </dd>
          </div>
        </dl>

        {/* 特殊器具 + 前往 */}
        <div className="mt-5 flex flex-1 items-end justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {specialEquipment.map((item) => (
              <span
                key={item}
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  item === "temp_kettle"
                    ? "bg-orange-500/10 text-orange-400"
                    : "bg-white/5 text-zinc-400"
                }`}
              >
                {tEquipment(item)}
              </span>
            ))}
          </div>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/5 text-zinc-400 transition-all group-hover:bg-amber-500 group-hover:text-zinc-950">
            <ArrowRight size={16} />
          </span>
        </div>
      </Link>

      <button
        type="button"
        onClick={onToggleFavorite}
        aria-pressed={isFavorite}
        aria-label={t(
          isFavorite ? "Recipe.favorite_remove" : "Recipe.favorite_add",
        )}
        className={`absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full transition-all group-hover:-translate-y-0.5 active:scale-90 ${
          isFavorite
            ? "text-rose-400"
            : "text-zinc-600 hover:bg-white/5 hover:text-zinc-300"
        }`}
      >
        <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
