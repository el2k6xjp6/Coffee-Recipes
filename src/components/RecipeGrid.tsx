"use client";

import type { Recipe } from "@/types/recipes";
import RecipeCard from "./RecipeCard";
import { useFavorites } from "@/hooks/useStored";

/** 可收藏的食譜網格（沖法頁、相關食譜共用） */
export default function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  const { favorites, toggleFavorite } = useFavorites();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {recipes.map((recipe) => (
        <RecipeCard
          key={recipe.id}
          recipe={recipe}
          isFavorite={favorites.has(recipe.id)}
          onToggleFavorite={() => toggleFavorite(recipe.id)}
        />
      ))}
    </div>
  );
}
