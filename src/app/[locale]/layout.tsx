import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Locale, locales } from "@/i18n/config";

// 純靜態輸出：預先產生所有語系
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
export const dynamicParams = false;
import "../globals.css";
import { Metadata, Viewport } from "next";
import { BASE_NAMESPACES, pickMessages } from "@/i18n/clientMessages";
import { BASE_URL } from "@/utils/seo";
import { SITE_NAME, getHomeMeta } from "@/utils/siteMeta"; // 1. 引入型別

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * 2. 新增 Viewport 設定 (Next.js 14+ 建議做法)
 * 把 theme-color 從 metadata 獨立出來
 */
export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

/**
 * generateMetadata - 產生 i18n 頁面 metadata
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const baseUrl = BASE_URL;

  const isZh = locale === "zh-TW";
  const siteName = SITE_NAME;
  const { title: defaultTitle, description } = getHomeMeta(locale);

  return {
    title: {
      default: defaultTitle,
      template: `%s | ${siteName}`,
    },
    description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/en`,
        "zh-TW": `${baseUrl}/zh-TW`,
        "x-default": `${baseUrl}/en`,
      },
    },
    openGraph: {
      title: defaultTitle,
      description,
      url: `${baseUrl}/${locale}`,
      siteName,
      locale: isZh ? "zh_TW" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary",
      title: defaultTitle,
      description,
    },
    icons: {
      icon: "/favicon.ico",
      apple: "/apple-touch-icon.png",
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: "Coffee Timer",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider
          messages={pickMessages(messages, BASE_NAMESPACES)}
        >
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
