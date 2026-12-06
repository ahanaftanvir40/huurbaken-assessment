"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { Arrow } from "./icons/Arrow";

const links = [
  { href: "/how-it-works", key: "how" },
  { href: "/about", key: "about" },
  { href: "/faq", key: "faq" },
] as const;

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean | ((v: boolean) => boolean)) =>
    setOpenOn(() => {
      const value = typeof next === "function" ? next(open) : next;
      return value ? pathname : null;
    });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a href="#main" className="skip-link">
        {t("skip")}
      </a>
      <header className="site-header sticky top-0 z-50">
        <div className="rim-flat">
          <div className="sheet tone-chalk tear-b pb-[var(--tear)]">
            <div className="shell flex h-[4.25rem] items-center justify-between gap-6 lg:h-[4.75rem]">
              <Link href="/" aria-label={t("home")} className="shrink-0">
                <Logo priority className="!h-8 sm:!h-10" />
              </Link>

              <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
                {links.map((l) => {
                  const active = pathname === l.href;
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={`font-display text-[1.3rem] font-extrabold uppercase tracking-[0.03em] underline-offset-[0.35em] transition-colors hover:text-red ${
                        active ? "underline decoration-red decoration-[3px]" : ""
                      }`}
                    >
                      {t(l.key)}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden items-center gap-5 lg:flex">
                <LanguageSwitcher />
                <span className="slip-wrap">
                  <Link href="/contact" className="slip slip-red slip-sm">
                    {t("cta")}
                    <Arrow />
                  </Link>
                </span>
              </div>

              <div className="flex items-center gap-3 lg:hidden">
                <LanguageSwitcher />
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls="mobile-menu"
                  aria-label={open ? t("close") : t("menu")}
                  onClick={() => setOpen((v) => !v)}
                  className="font-display flex min-h-11 min-w-11 items-center justify-center gap-2 bg-ink px-3 text-[1.1rem] font-extrabold uppercase tracking-[0.05em] text-chalk"
                >
                  <span aria-hidden="true" className="relative block h-3 w-4">
                    <span
                      className={`absolute left-0 h-[2.5px] w-4 bg-current transition-transform duration-300 ${
                        open ? "top-[5px] rotate-45" : "top-0"
                      }`}
                    />
                    <span
                      className={`absolute left-0 h-[2.5px] w-4 bg-current transition-transform duration-300 ${
                        open ? "top-[5px] -rotate-45" : "top-[9.5px]"
                      }`}
                    />
                  </span>
                  <span className="hidden sm:inline">{open ? t("close") : t("menu")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="fixed inset-x-0 bottom-0 top-[calc(4.25rem+var(--tear))] z-40 overflow-y-auto lg:hidden"
        >
          <div className="sheet tone-ink tear-t min-h-full pt-10">
            <nav aria-label="Mobile" className="shell flex flex-col pb-12">
              {[{ href: "/", key: "home" as const }, ...links, { href: "/contact", key: "contact" as const }].map(
                (l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={pathname === l.href ? "page" : undefined}
                    className="display border-b-2 border-chalk/20 py-4 text-[2.6rem] text-chalk aria-[current=page]:text-wheat"
                  >
                    {l.key === "home" ? "Home" : t(l.key)}
                  </Link>
                ),
              )}
              <span className="slip-wrap mt-10 self-start">
                <Link href="/contact" className="slip slip-red">
                  {t("cta")}
                  <Arrow />
                </Link>
              </span>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
