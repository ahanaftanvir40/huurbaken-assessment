import { getTranslations, setRequestLocale } from "next-intl/server";
import { CloseBand } from "@/components/CloseBand";
import { PageHero } from "@/components/PageHero";
import { PageMotion } from "@/components/PageMotion";
import { Sheet } from "@/components/Sheet";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "faqPage" });
  return { title: `${t("title")} · Huurbaken`, description: t("lead") };
}

const sizes = [3, 4, 1];

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faqPage");
  const groups = sizes.map((n, g) => ({
    title: t(`groups.${g}.title`),
    items: Array.from({ length: n }, (_, i) => ({
      q: t(`groups.${g}.items.${i}.q`),
      a: t(`groups.${g}.items.${i}.a`),
    })),
  }));

  return (
    <PageMotion>
      <PageHero title={t("title")} lead={t("lead")} poster="Vragen?" posterTone="wheat" />
      <section className="pb-[var(--section)]">
        <div className="shell grid gap-16">
          {groups.map((g, gi) => (
            <div key={g.title} className="settle grid gap-6 lg:grid-cols-12 lg:gap-8">
              <h2 className="display t-2 lg:col-span-4">{g.title}</h2>
              <Sheet
                tone="chalk"
                tear="tb"
                className={`lg:col-span-7 lg:col-start-6 ${gi % 2 ? "lg:rotate-[0.5deg]" : "lg:-rotate-[0.5deg]"}`}
                innerClassName="px-6 py-8 sm:px-10 sm:py-10"
              >
                {g.items.map((it, i) => (
                  <details key={it.q} className="faq-item" open={g === groups[0] && i === 0}>
                    <summary>
                      {it.q}
                      <span className="plus" aria-hidden="true" />
                    </summary>
                    <p className="answer">{it.a}</p>
                  </details>
                ))}
              </Sheet>
            </div>
          ))}
        </div>
      </section>
      <CloseBand />
    </PageMotion>
  );
}
