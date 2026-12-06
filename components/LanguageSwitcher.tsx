"use client";

import { useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

type Props = {
  tone?: "dark" | "light";
};

export function LanguageSwitcher({ tone = "dark" }: Props) {
  const t = useTranslations("lang");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const light = tone === "light";

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={`inline-flex items-stretch border-2 ${
        light ? "border-chalk" : "border-ink"
      } ${pending ? "opacity-60" : ""}`}
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={t(code === "nl" ? "nlFull" : "enFull")}
            disabled={pending}
            onClick={() => {
              if (active) return;
              // Arrive at the top, as Next would anyway; scroll-triggered motion
              // on the new page then starts from a clean position.
              window.scrollTo({ top: 0, behavior: "instant" });
              startTransition(() => router.replace(pathname, { locale: code }));
            }}
            className={`font-display min-w-11 px-2.5 py-1.5 text-[1.05rem] font-extrabold leading-none tracking-[0.06em] transition-colors ${
              active
                ? light
                  ? "bg-chalk text-ink"
                  : "bg-ink text-chalk"
                : light
                  ? "text-chalk hover:bg-chalk/15"
                  : "text-ink hover:bg-ink/10"
            }`}
          >
            {t(code)}
          </button>
        );
      })}
    </div>
  );
}
