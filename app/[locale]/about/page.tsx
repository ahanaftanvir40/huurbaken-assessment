import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CloseBand } from "@/components/CloseBand";
import { PageHero } from "@/components/PageHero";
import { PageMotion } from "@/components/PageMotion";
import { Sheet } from "@/components/Sheet";
import { photoCredits } from "@/components/photoCredits";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  return { title: `${t("title")} · Huurbaken`, description: t("lead") };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");
  const blocks = [0, 1, 2].map((i) => ({ title: t(`blocks.${i}.title`), body: t(`blocks.${i}.body`) }));
  const law = await getTranslations("law");

  return (
    <PageMotion>
      <PageHero title={t("title")} lead={t("lead")} poster="Verhuurd" posterTone="red" />

      <section className="pb-[var(--section)]">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Sheet tone="chalk" tear="tb" className="settle lg:col-span-7 lg:-rotate-[0.4deg]" innerClassName="px-6 py-6 sm:px-10 sm:py-8">
            {blocks.map((b) => (
              <div key={b.title} className="grid gap-3 border-t-2 border-ink py-8 first:border-t-0 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-10">
                <h2 className="display t-3">{b.title}</h2>
                <p className="text-ink-soft">{b.body}</p>
              </div>
            ))}
          </Sheet>
          <figure className="settle lg:col-span-4 lg:col-start-9">
            <Sheet tone="wheat" tear="tb" className="rotate-[1.8deg]" innerClassName="p-4 pt-7 pb-6">
              <div className="halftone relative aspect-[3/4]" style={{ ["--tone" as string]: "var(--wheat)" }}>
                <Image src="/images/facade.jpg" alt="" fill sizes="(min-width: 1024px) 28vw, 92vw" className="object-cover object-[35%_50%]" />
              </div>
            </Sheet>
            <figcaption className="bill mt-4 text-ink-soft">{law("photoCaption")}</figcaption>
          </figure>
        </div>
        <p className="shell bill mt-10 uppercase text-ink-soft">{t("note")}</p>
      </section>

      <section id="credits" className="scroll-mt-28 pb-[var(--section)]" aria-labelledby="credits-title">
        <div className="shell">
          <Sheet tone="chalk" tear="tb" className="settle max-w-[60rem] lg:rotate-[0.3deg]" innerClassName="px-6 py-10 sm:px-10">
            <h2 id="credits-title" className="display t-2">{t("creditsTitle")}</h2>
            <p className="mt-3 max-w-[60ch] text-ink-soft">{t("creditsNote")}</p>
            <ul className="mt-6">
              {photoCredits.map((c) => (
                <li key={c.file} className="grid gap-1 border-t-2 border-ink/80 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] sm:gap-6">
                  <a href={c.url} className="text-link font-medium" rel="noopener noreferrer" target="_blank">
                    {c.subject}
                  </a>
                  <span className="text-ink-soft">{c.author}</span>
                  <span className="bill uppercase text-ink-soft">{c.license}</span>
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
