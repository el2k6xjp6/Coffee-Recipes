"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Check, Share2 } from "lucide-react";

/**
 * 分享這個食譜（含目前粉量）。
 * 手機優先用系統分享選單，不支援時改為複製連結。
 */
export default function ShareButton({
  title,
  coffee,
  defaultCoffee,
}: {
  title: string;
  coffee: number;
  defaultCoffee: number;
}) {
  const t = useTranslations("Recipe");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const buildUrl = () => {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    // 粉量不是預設值才帶參數，網址保持乾淨
    if (coffee !== defaultCoffee)
      url.searchParams.set("coffee", String(coffee));
    return url.toString();
  };

  const share = async () => {
    const url = buildUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // 使用者自己關掉分享選單，不需要再複製
        if ((error as DOMException).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // 剪貼簿被瀏覽器擋住時，退而求其次讓使用者自己複製
      window.prompt(t("share_manual"), url);
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label={t("share")}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-zinc-500 transition-colors hover:text-white active:scale-90"
    >
      {copied ? (
        <Check size={18} className="text-green-400" />
      ) : (
        <Share2 size={18} />
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? t("share_copied") : ""}
      </span>
      {copied && (
        <span className="absolute right-0 -bottom-9 z-10 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs font-semibold whitespace-nowrap text-white shadow-lg">
          {t("share_copied")}
        </span>
      )}
    </button>
  );
}
