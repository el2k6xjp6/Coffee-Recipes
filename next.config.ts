import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import withSerwistInit from "@serwist/next";

/**
 * 純靜態輸出：next build 產生 out/ 資料夾，直接部署到 Cloudflare Pages。
 * 線上沒有 Next.js 伺服器，所以：
 * - 轉址寫在 public/_redirects
 * - 安全標頭（CSP 等）寫在 public/_headers
 * - 首頁 / 的語言判斷在 src/app/(root)/page.tsx（瀏覽器端）
 */

const withNextIntl = createNextIntlPlugin();

// PWA：離線快取（取代已停止維護的 next-pwa）
const withSerwist = withSerwistInit({
  swSrc: "src/app/sw.ts",
  swDest: "public/sw.js",
  disable: process.env.NODE_ENV === "development",
  // 只預先快取圖示與 manifest：_headers、_redirects 是 Cloudflare 的設定檔，
  // 線上無法下載，放進預先快取會讓整個 service worker 安裝失敗
  globPublicPatterns: ["*.{png,ico,webmanifest}"],
});

const nextConfig: NextConfig = {
  output: "export",
  // 靜態輸出沒有圖片最佳化伺服器
  images: { unoptimized: true },
};

export default withSerwist(withNextIntl(nextConfig));
