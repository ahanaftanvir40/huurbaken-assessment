import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

export function SiteFooter() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const contact = useTranslations("contactPage");
  const year = 2026;

  const pages = [
    { href: "/", label: "Home" },
    { href: "/how-it-works", label: nav("how") },
    { href: "/about", label: nav("about") },
    { href: "/faq", label: nav("faq") },
    { href: "/contact", label: nav("contact") },
    { href: "/privacy", label: nav("privacy") },
  ] as const;

  return (
    <footer className="sheet tone-ink tear-t relative -mt-[var(--tear)] pt-[calc(var(--tear)+4rem)]">
      <div className="shell grid gap-12 pb-10 md:grid-cols-[1.3fr_1fr_1fr] md:gap-10">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="display t-3 mt-6 text-chalk">{t("tagline")}</p>
        </div>

        <nav aria-label={t("pages")}>
          <h2 className="bill font-bold uppercase text-wheat">{t("pages")}</h2>
          <ul className="mt-4 grid gap-2">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="text-chalk/90 transition-colors hover:text-wheat">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="bill font-bold uppercase text-wheat">{t("contact")}</h2>
          <p className="mt-4">
            <a href={`mailto:${contact("email")}`} className="text-chalk underline decoration-red decoration-2 hover:text-wheat">
              {contact("email")}
            </a>
          </p>
          <div className="mt-6">
            <LanguageSwitcher tone="light" />
          </div>
        </div>
      </div>
      <div className="shell flex flex-col gap-2 border-t border-chalk/15 py-6 text-[0.875rem] text-chalk/70 sm:flex-row sm:justify-between">
        <p>
          {t("rights", { year })} · {t("fictional")}
        </p>
        <Link href={{ pathname: "/about", hash: "credits" }} className="underline decoration-chalk/40 hover:text-wheat">
          {t("photos")}
        </Link>
      </div>
    </footer>
  );
}
