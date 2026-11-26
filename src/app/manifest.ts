import { MetadataRoute } from "next";

// 純靜態輸出：建置時產生
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Coffee Brew Timer",
    short_name: "CoffeeTimer",
    description: "Your open-source coffee brewing companion.",
    start_url: "/en",
    display: "standalone",
    background_color: "#09090b",
    theme_color: "#09090b",
    lang: "en",
    icons: [
      {
        src: "/icon-192.png", // 確保 public 資料夾裡有這張圖
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png", // 確保 public 資料夾裡有這張圖
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
