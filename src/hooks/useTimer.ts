import { useEffect, useRef, useState } from "react";

/**
 * useTimer - 以時間戳計算經過時間
 * 用 performance.now() 計算，而不是每秒 +1，
 * 切到背景或分頁被節流時也不會漂移。
 */
export function useTimer(active: boolean) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const baseRef = useRef(0); // 之前幾段累積的毫秒
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    startRef.current = performance.now();
    const tick = () =>
      setElapsedMs(baseRef.current + performance.now() - startRef.current!);
    const id = setInterval(tick, 200);
    return () => {
      clearInterval(id);
      if (startRef.current !== null) {
        baseRef.current += performance.now() - startRef.current;
        startRef.current = null;
      }
      setElapsedMs(baseRef.current);
    };
  }, [active]);

  const reset = () => {
    baseRef.current = 0;
    startRef.current = active ? performance.now() : null;
    setElapsedMs(0);
  };

  return { seconds: Math.floor(elapsedMs / 1000), reset };
}

/** 沖煮中保持螢幕常亮（瀏覽器不支援時靜默略過） */
export function useWakeLock(active: boolean) {
  useEffect(() => {
    if (!active || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | null = null;
    let cancelled = false;

    const request = () =>
      navigator.wakeLock
        .request("screen")
        .then((l) => {
          if (cancelled) l.release();
          else lock = l;
        })
        .catch(() => {});

    // 切回分頁時鎖會被釋放，需重新要求
    const onVisible = () => {
      if (document.visibilityState === "visible") request();
    };

    request();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener("visibilitychange", onVisible);
      lock?.release().catch(() => {});
    };
  }, [active]);
}
