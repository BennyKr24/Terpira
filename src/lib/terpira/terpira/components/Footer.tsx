import Link from "next/link";
import { useLocale } from "@/components/LocaleProvider";

export function Footer() {
  const { t } = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-terpira-border/60 bg-transparent py-8 text-sm text-terpira-text dark:border-terpira-border/50 dark:bg-transparent dark:text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <p className="font-semibold text-terpira-dark dark:text-white">Terpira</p>
          <p>{t("site.description")}</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <Link href="/" className="hover:text-terpira-accent">
            Home
          </Link>
          <Link href="/forschung" className="hover:text-terpira-accent">
            Forschung
          </Link>
          <Link href="/anleitungen" className="hover:text-terpira-accent">
            Leitfäden
          </Link>
        </div>

        <p className="text-xs text-terpira-text/70 dark:text-white/60">
          {t("footer.copyright", { year })}
        </p>
      </div>
    </footer>
  );
}
