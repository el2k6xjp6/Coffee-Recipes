"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { useSearchParams } from "next/navigation";
import { Languages } from "lucide-react";

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const toggleLocale = () => {
    const nextLocale = locale === "en" ? "zh-TW" : "en";
    try {
      localStorage.setItem("coffee-timer:locale", nextLocale);
    } catch {}
    const query = Object.fromEntries(searchParams.entries());
    router.replace({ pathname, query }, { locale: nextLocale });
  };

  return (
    <button
      onClick={toggleLocale}
      aria-label={locale === "en" ? "切換為繁體中文" : "Switch to English"}
      className="flex min-h-11 items-center gap-1.5 rounded-full border border-white/10 px-3.5 text-xs font-semibold text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
    >
      <Languages size={14} />
      {locale === "en" ? "中文" : "EN"}
    </button>
  );
}
