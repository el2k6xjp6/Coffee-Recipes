"use client";

import { useMemo, useState } from "react";
import type { Recipe } from "@/types/recipes";
import { useTranslations } from "next-intl";
import RecipeCard from "@/components/RecipeCard";

export default function RecipeExplorer({ recipes }: { recipes: Recipe[] }) {
  const tMethods = useTranslations("Methods");
  const tCommon = useTranslations("common");
  const [selectedMethod, setSelectedMethod] = useState<string>("ALL");

  // 依食譜數量排序器具，常用的排前面
  const methods = useMemo(() => {
    const counts = new Map<string, number>();
    recipes.forEach((r) => counts.set(r.method, (counts.get(r.method) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([m]) => m);
  }, [recipes]);

  const filtered =
    selectedMethod === "ALL"
      ? recipes
      : recipes.filter((r) => r.method === selectedMethod);

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
      active
        ? "border-amber-500 bg-amber-500 text-zinc-950"
        : "border-white/10 text-zinc-400 hover:border-white/20 hover:text-white"
    }`;

  return (
    <div>
      <div className="no-scrollbar -mx-5 mb-6 flex gap-2 overflow-x-auto px-5 pb-1">
        <button
          onClick={() => setSelectedMethod("ALL")}
          className={chip(selectedMethod === "ALL")}
        >
          {tCommon("all")} · {recipes.length}
        </button>
        {methods.map((method) => (
          <button
            key={method}
            onClick={() => setSelectedMethod(method)}
            className={chip(selectedMethod === method)}
          >
            {tMethods(method)}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
