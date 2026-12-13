"use client";

import { useMemo, useState } from "react";
import type { Recipe } from "@/types/recipes";
import { useTranslations } from "next-intl";
import RecipeCard from "@/components/RecipeCard";
import { useFavorites } from "@/hooks/useStored";
import { DIFFICULTY_RANK } from "@/utils/recipe";
import { Heart, Sprout } from "lucide-react";

const BEGINNER = "BEGINNER";
const FAVORITES = "FAVORITES";

export default function RecipeExplorer({ recipes }: { recipes: Recipe[] }) {
  const tMethods = useTranslations("Methods");
  const tCommon = useTranslations("common");
  const tIndex = useTranslations("Index");
  const { favorites, toggleFavorite } = useFavorites();
  const [selectedMethod, setSelectedMethod] = useState<string>("ALL");

  // 依食譜數量排序器具，常用的排前面
  const methods = useMemo(() => {
    const counts = new Map<string, number>();
    recipes.forEach((r) =>
      counts.set(r.method, (counts.get(r.method) ?? 0) + 1),
    );
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([m]) => m);
  }, [recipes]);

  // 收藏的排最前面，其次依難度（新手友善在前），同級維持原順序
  const sorted = useMemo(
    () =>
      [...recipes].sort(
        (a, b) =>
          Number(favorites.has(b.id)) - Number(favorites.has(a.id)) ||
          DIFFICULTY_RANK[a.difficulty] - DIFFICULTY_RANK[b.difficulty],
      ),
    [recipes, favorites],
  );

  // 收藏全部取消時，退回「全部」
  const activeFilter =
    selectedMethod === FAVORITES && favorites.size === 0
      ? "ALL"
      : selectedMethod;

  const filtered = sorted.filter((r) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === BEGINNER) return r.difficulty === "beginner";
    if (activeFilter === FAVORITES) return favorites.has(r.id);
    return r.method === activeFilter;
  });

  const chip = (active: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center rounded-full border px-4 text-sm font-bold transition-all ${
      active
        ? "border-amber-500 bg-amber-500 text-zinc-950"
        : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
    }`;

  return (
    <div>
      <div className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1">
        <button
          onClick={() => setSelectedMethod("ALL")}
          className={chip(activeFilter === "ALL")}
        >
          {tCommon("all")} · {recipes.length}
        </button>
        {favorites.size > 0 && (
          <button
            onClick={() => setSelectedMethod(FAVORITES)}
            className={`${chip(activeFilter === FAVORITES)} flex items-center gap-1.5`}
          >
            <Heart size={12} fill="currentColor" />
            {tIndex("filter_favorites")} · {favorites.size}
          </button>
        )}
        <button
          onClick={() => setSelectedMethod(BEGINNER)}
          className={`${chip(activeFilter === BEGINNER)} flex items-center gap-1.5`}
        >
          <Sprout size={12} />
          {tIndex("filter_beginner")}
        </button>
        {methods.map((method) => (
          <button
            key={method}
            onClick={() => setSelectedMethod(method)}
            className={chip(activeFilter === method)}
          >
            {tMethods(method)}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            isFavorite={favorites.has(recipe.id)}
            onToggleFavorite={() => toggleFavorite(recipe.id)}
          />
        ))}
      </div>
    </div>
  );
}
