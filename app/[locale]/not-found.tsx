import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sheet } from "@/components/Sheet";
import { Arrow } from "@/components/icons/Arrow";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <section className="relative isolate overflow-hidden py-[var(--section)]">
      <div className="shell grid gap-10 lg:grid-cols-12">
        <Sheet tone="chalk" tear="tb" className="-rotate-[1deg] lg:col-span-8" innerClassName="px-6 py-14 sm:px-12">
          <p className="display text-[7rem] leading-[0.8] text-red sm:text-[10rem]" aria-hidden="true">404</p>
          <h1 className="display t-1 mt-6 max-w-[14ch]">{t("title")}</h1>
          <p className="lead mt-5 text-ink-soft">{t("body")}</p>
          <span className="slip-wrap mt-10 inline-block">
            <Link href="/" className="slip">
              {t("home")}
              <Arrow />
            </Link>
          </span>
        </Sheet>
      </div>
    </section>
  );
}
