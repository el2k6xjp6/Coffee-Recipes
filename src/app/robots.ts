import { MetadataRoute } from "next";
import { BASE_URL } from "@/utils/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 不要擋 /_next/：Googlebot 需要讀取 JS / CSS 才能正確渲染頁面
      disallow: ["/api/"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
