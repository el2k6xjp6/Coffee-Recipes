import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import { Coffee } from "lucide-react";
import LocaleSwitcher from "./LocaleSwitcher";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-zinc-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2 text-sm font-black tracking-tight text-white"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500 text-zinc-950">
            <Coffee size={16} strokeWidth={2.5} />
          </span>
          Coffee Brew Timer
        </Link>
        <Suspense>
          <LocaleSwitcher />
        </Suspense>
      </div>
    </header>
  );
}
