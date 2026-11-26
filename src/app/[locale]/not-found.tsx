import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SiteHeader from "@/components/SiteHeader";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-white">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="text-6xl">☕</p>
        <h1 className="mt-6 text-2xl font-black">{t("title")}</h1>
        <p className="mt-2 text-zinc-400">{t("description")}</p>
        <Link
          href="/"
          className="mt-8 rounded-full bg-white px-6 py-3 text-sm font-bold text-zinc-950"
        >
          {t("back")}
        </Link>
      </main>
    </div>
  );
}
