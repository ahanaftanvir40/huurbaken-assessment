import { getTranslations, setRequestLocale } from "next-intl/server";
import { LeadForm } from "@/components/LeadForm";
import { PageMotion } from "@/components/PageMotion";
import { Sheet } from "@/components/Sheet";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });
  return { title: `${t("title")} · Huurbaken`, description: t("lead") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contactPage");
  const next = [0, 1, 2].map((i) => t(`next.${i}`));

  return (
    <PageMotion>
      <section className="page-hero relative isolate overflow-hidden pb-[var(--section)] pt-10 lg:pt-14">
        <Sheet
          tone="red"
          tear="b"
          aria-hidden={true}
          className="page-poster pointer-events-none absolute -left-10 top-0 w-[30rem] -rotate-[2deg] select-none lg:w-[40rem]"
          innerClassName="px-8 pb-12 pt-8"
        >
          <span className="display block text-[8rem] leading-[0.8] lg:text-[13rem]">Bel ons</span>
        </Sheet>

        <div className="shell relative grid gap-8 pt-28 lg:grid-cols-12 lg:gap-8 lg:pt-24">
          <div className="lg:col-span-5">
            <Sheet tone="ink" tear="tb" className="page-sheet -rotate-[0.8deg]" innerClassName="px-6 py-12 sm:px-10">
              <h1 className="display t-1 text-chalk">{t("title")}</h1>
              <p className="lead mt-5 text-chalk/90">{t("lead")}</p>
            </Sheet>
            <div className="settle mt-10 px-1">
              <h2 className="display t-3">{t("nextTitle")}</h2>
              <ol className="mt-4 grid gap-3">
                {next.map((n, i) => (
                  <li key={n} className="grid grid-cols-[2.25rem_1fr] gap-2 border-t-2 border-ink pt-3">
                    <span className="display text-[1.8rem] leading-none text-red">{i + 1}</span>
                    <span className="text-ink-soft">{n}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-ink-soft">
                {t("emailLabel")}{" "}
                <a href={`mailto:${t("email")}`} className="text-link">
                  {t("email")}
                </a>
              </p>
            </div>
          </div>
          <Sheet tone="chalk" tear="tb" className="settle lg:col-span-7 lg:mt-10 lg:rotate-[0.5deg]" innerClassName="px-5 py-10 sm:px-10 lg:px-12 lg:py-12">
            <LeadForm variant="full" />
          </Sheet>
        </div>
      </section>
    </PageMotion>
  );
}
