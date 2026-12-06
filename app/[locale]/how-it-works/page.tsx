import { getTranslations, setRequestLocale } from "next-intl/server";
import { CloseBand } from "@/components/CloseBand";
import { PageHero } from "@/components/PageHero";
import { PageMotion } from "@/components/PageMotion";
import { Sheet } from "@/components/Sheet";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "howPage" });
  return { title: `${t("title")} · Huurbaken`, description: t("lead") };
}

const tones = ["chalk", "chalk", "wheat", "chalk", "indigo"] as const;

export default async function HowPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("howPage");
  const steps = [0, 1, 2, 3, 4].map((i) => ({
    title: t(`steps.${i}.title`),
    body: t(`steps.${i}.body`),
    you: t(`steps.${i}.you`),
  }));
  const need = [0, 1, 2, 3].map((i) => t(`need.${i}`));

  return (
    <PageMotion>
      <PageHero title={t("title")} lead={t("lead")} poster="Stap 1–5" posterTone="indigo" />

      <section className="pb-[var(--section)]" aria-label={t("title")}>
        <ol className="shell grid gap-6 lg:gap-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className={`settle grid items-start gap-4 sm:grid-cols-[6rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,46rem)_minmax(0,1fr)] lg:gap-8 ${
                i % 2 ? "lg:pl-16" : ""
              }`}
            >
              <span className="display text-[5rem] leading-[0.8] text-red sm:text-[6.5rem] lg:text-right lg:text-[8rem]" aria-hidden="true">
                {i + 1}
              </span>
              <Sheet
                tone={tones[i]}
                tear="tb"
                className={i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"}
                innerClassName="px-6 py-9 sm:px-9"
              >
                <h2 className="display t-3">
                  <span className="sr-only">{i + 1}. </span>
                  {s.title}
                </h2>
                <p className={`mt-3 ${tones[i] === "indigo" ? "text-chalk/90" : "text-ink-soft"}`}>{s.body}</p>
              </Sheet>
              <p className="bill flex items-center gap-3 self-center uppercase text-ink-soft sm:col-start-2 lg:col-start-auto">
                <span aria-hidden="true" className="h-[3px] w-6 flex-none bg-red" />
                {s.you}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pb-[var(--section)]">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <Sheet tone="indigo" tear="tb" className="settle lg:col-span-7 lg:-rotate-[0.8deg]" innerClassName="px-6 py-12 sm:px-10 lg:px-12 lg:py-14">
            <h2 className="display t-2 text-chalk">{t("tenantsTitle")}</h2>
            <p className="lead mt-5 text-chalk/90">{t("tenantsBody")}</p>
          </Sheet>
          <Sheet tone="wheat" tear="tb" className="settle lg:col-span-5 lg:mt-16 lg:rotate-[1.2deg]" innerClassName="px-6 py-12 sm:px-10">
            <h2 className="display t-2">{t("needTitle")}</h2>
            <ul className="mt-5 grid gap-3">
              {need.map((n) => (
                <li key={n} className="flex gap-3 border-t-2 border-ink/80 pt-3">
                  <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 flex-none bg-ink" />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </Sheet>
        </div>
      </section>

      <CloseBand />
    </PageMotion>
  );
}
