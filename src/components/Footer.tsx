import { Github, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import SupportButton from "./SupportButton";

export default function Footer() {
  const t = useTranslations("Footer");
  return (
    <footer className="relative z-10 mt-auto flex flex-col items-center gap-3 border-t border-white/5 py-8">
      {/* 1. 支持作者：醒目的文字按鈕 */}
      <p className="max-w-xs text-center text-xs text-zinc-500">
        {t("support_blurb")}
      </p>
      <SupportButton />

      {/* 2. 其他連結 */}
      <div className="mt-2 flex items-center gap-4">
        {/* GitHub */}
        <a
          href="https://github.com/el2k6xjp6/Coffee-Recipes"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-11 w-11 items-center justify-center text-zinc-600 transition-colors hover:text-white"
          aria-label="GitHub Repo"
        >
          <Github size={20} />
        </a>

        {/* Email 或 個人網站 */}
        <a
          href="mailto:deron@el2k6xjp6.com"
          className="group flex h-11 w-11 items-center justify-center text-zinc-600 transition-colors hover:text-white"
          aria-label="Contact Me"
        >
          <Mail size={20} />
        </a>
      </div>

      {/* 3. 版權宣告 & 版本號 */}
      <div className="flex flex-col items-center gap-1 text-[11px] tracking-widest text-zinc-600 uppercase">
        <p>© 2026 Coffee Timer</p>
        <a
          href="https://github.com/el2k6xjp6/Coffee-Recipes/blob/main/ATTRIBUTION.md"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center tracking-normal normal-case underline-offset-2 hover:text-zinc-300 hover:underline"
        >
          {t("attribution")}
        </a>
        <p className="opacity-50">v1.0.0 • Made with ❤️ by el2k6xjp6</p>
      </div>
    </footer>
  );
}
