import { useMemo, useSyncExternalStore } from "react";

/**
 * 以 localStorage 儲存使用者偏好（收藏、上次粉量）
 * 用 useSyncExternalStore：伺服器渲染時回傳 null，
 * 載入後才讀取，避免 hydration 不一致。
 */
const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback); // 其他分頁的變更
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null; // 無痕模式或停用儲存
  }
}

export function useStoredRaw(key: string) {
  return useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );
}

export function writeStored(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // 忽略：儲存失敗時僅本次有效
  }
  listeners.forEach((l) => l());
}

// --- 收藏 ---
const FAVORITES_KEY = "coffee-timer:favorites";

export function useFavorites() {
  const raw = useStoredRaw(FAVORITES_KEY);
  const favorites = useMemo(() => {
    try {
      const parsed = JSON.parse(raw ?? "[]");
      return new Set<string>(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set<string>();
    }
  }, [raw]);

  const toggleFavorite = (id: string) => {
    const next = new Set(favorites);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    writeStored(FAVORITES_KEY, JSON.stringify([...next]));
  };

  return { favorites, toggleFavorite };
}

// --- 每個食譜上次使用的粉量 ---
const doseKey = (recipeId: string) => `coffee-timer:dose:${recipeId}`;

export function useStoredDose(recipeId: string) {
  const raw = useStoredRaw(doseKey(recipeId));
  const dose = raw === null ? null : Number(raw);
  const setDose = (value: number | null) =>
    writeStored(doseKey(recipeId), value === null ? null : String(value));
  return [dose !== null && Number.isFinite(dose) ? dose : null, setDose] as const;
}
