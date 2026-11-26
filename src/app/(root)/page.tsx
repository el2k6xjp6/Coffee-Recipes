import type { Metadata } from "next";
import Link from "next/link";
import { BASE_URL } from "@/utils/seo";

/**
 * 根目錄 /：純靜態網站沒有 middleware，改在瀏覽器判斷語言。
 * 優先順序：使用者曾經手動切換的語言 → 瀏覽器語言（中文 → zh-TW）→ 英文。
 */
export const metadata: Metadata = {
  title: "Coffee Brew Timer",
  // 這頁只負責轉址，不需要被收錄；x-default 指向英文首頁
  robots: { index: false, follow: true },
  alternates: {
    canonical: `${BASE_URL}/en`,
    languages: {
      en: `${BASE_URL}/en`,
      "zh-TW": `${BASE_URL}/zh-TW`,
      "x-default": `${BASE_URL}/en`,
    },
  },
};

const redirectScript = `
(function () {
  var saved = null;
  try { saved = localStorage.getItem("coffee-timer:locale"); } catch (e) {}
  var lang = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  var target = saved === "en" || saved === "zh-TW"
    ? saved
    : lang.toLowerCase().indexOf("zh") === 0 ? "zh-TW" : "en";
  location.replace("/" + target + location.search + location.hash);
})();
`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/en" />
      </noscript>
      {/* JavaScript 關閉時的備用連結 */}
      <main className="flex min-h-screen items-center justify-center gap-6 bg-zinc-950 text-white">
        <Link href="/en" className="underline">
          English
        </Link>
        <Link href="/zh-TW" className="underline">
          繁體中文
        </Link>
      </main>
    </>
  );
}
