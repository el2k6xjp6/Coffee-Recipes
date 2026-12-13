import { Coffee } from "lucide-react";
import { useTranslations } from "next-intl";

export const SUPPORT_URL = "https://www.buymeacoffee.com/el2k6xjp6";

/** Buy Me a Coffee 按鈕（有文字，一看就知道是什麼）。Footer 與沖完畫面共用。 */
export default function SupportButton({ size = "md" }: { size?: "sm" | "md" }) {
  const t = useTranslations("Footer");
  return (
    <a
      href={SUPPORT_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center gap-2 rounded-full bg-amber-500 font-bold text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.25)] transition-transform hover:scale-105 active:scale-95 ${
        size === "sm" ? "px-4 py-2 text-xs" : "px-5 py-2.5 text-sm"
      }`}
    >
      <Coffee size={size === "sm" ? 14 : 16} strokeWidth={2.5} />
      {t("coffee")}
    </a>
  );
}
