import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHero } from "@/components/PageHero";
import { PageMotion } from "@/components/PageMotion";
import { Sheet } from "@/components/Sheet";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacyPage" });
  return { title: `${t("title")} · Huurbaken`, description: t("lead") };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacyPage");
  const sections = [0, 1, 2].map((i) => ({ title: t(`sections.${i}.title`), body: t(`sections.${i}.body`) }));

  return (
    <PageMotion>
      <PageHero title={t("title")} lead={t("lead")} poster="AVG" posterTone="ink" />
      <section className="pb-[var(--section)]">
        <div className="shell">
          <Sheet tone="chalk" tear="tb" className="settle max-w-[52rem] lg:ml-[calc(100%/12)]" innerClassName="px-6 py-6 sm:px-10 sm:py-8">
            {sections.map((s) => (
              <div key={s.title} className="prose-measure border-t-2 border-ink py-8 first:border-t-0">
                <h2 className="display t-3">{s.title}</h2>
                <p className="mt-3 text-ink-soft">{s.body}</p>
              </div>
            ))}
          </Sheet>
        </div>
      </section>
    </PageMotion>
  );
}
