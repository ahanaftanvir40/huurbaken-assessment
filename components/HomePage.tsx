import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { CloseBand } from "./CloseBand";
import { HomeMotion } from "./HomeMotion";
import { LeadForm } from "./LeadForm";
import { Sheet } from "./Sheet";
import { Arrow } from "./icons/Arrow";

const billTones = ["red", "indigo", "ink", "wheat", "red"] as const;
const billShape = [
  "lg:ml-0 lg:mr-10 lg:-rotate-[1.2deg]",
  "lg:ml-16 lg:rotate-[0.8deg]",
  "lg:ml-4 lg:mr-20 lg:-rotate-[0.5deg]",
  "lg:ml-24 lg:rotate-[1.4deg]",
  "lg:ml-8 lg:mr-6 lg:-rotate-[0.9deg]",
];

export function HomePage() {
  const home = useTranslations("home");
  const nn = useTranslations("notNeeded");
  const process = useTranslations("process");
  const law = useTranslations("law");
  const buy = useTranslations("buy");
  const faqT = useTranslations("faqTeaser");
  const faq = useTranslations("faqPage");

  const bills = [0, 1, 2, 3, 4].map((i) => ({
    bill: nn(`items.${i}.bill`),
    reason: nn(`items.${i}.reason`),
  }));
  const steps = [0, 1, 2].map((i) => ({
    title: process(`steps.${i}.title`),
    body: process(`steps.${i}.body`),
  }));
  const buyPhotos = [
    "/images/terraced-row.jpg",
    "/images/apartment-block.jpg",
    "/images/mixed-use.jpg",
    "/images/portiekflat.jpg",
    "/images/rental-street.jpg",
  ];
  const buyItems = [0, 1, 2, 3, 4].map((i) => ({
    name: buy(`items.${i}.name`),
    note: buy(`items.${i}.note`),
    photo: buyPhotos[i],
  }));
  const questions = [
    [0, 0],
    [1, 0],
    [1, 1],
    [1, 2],
  ].map(([g, i]) => ({
    q: faq(`groups.${g}.items.${i}.q`),
    a: faq(`groups.${g}.items.${i}.a`),
  }));

  return (
    <HomeMotion>
      {/* ── HERO: the offer, and the building it is about ───── */}
      <section className="hero relative isolate overflow-hidden" aria-labelledby="hero-title">
        <div className="shell grid items-center gap-y-0 pb-16 pt-6 lg:min-h-[calc(100svh-5.5rem)] lg:grid-cols-12 lg:gap-x-8 lg:py-12">
          {/* The rented building, with its listing torn away (decorative) */}
          <div className="hero-visual relative z-20 order-1 mx-auto w-full max-w-[34rem] lg:z-auto lg:order-2 lg:col-span-5 lg:col-start-8 lg:max-w-none">
            <Sheet
              tone="chalk"
              tear="tb"
              variant={2}
              className="hero-poster rotate-[1.8deg]"
              innerClassName="p-3 pb-4 pt-6 sm:p-4 sm:pt-7"
            >
              <div
                className="halftone relative aspect-[12/5] sm:aspect-[4/3] lg:aspect-[4/5]"
                style={{ ["--tone" as string]: "var(--chalk)" }}
              >
                <Image
                  src="/images/apartment-block.jpg"
                  alt={home("photoAlt")}
                  fill
                  priority
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  className="hero-photo object-cover object-[50%_35%]"
                />
              </div>
            </Sheet>

            {/* What the building is: rented. */}
            <Sheet
              tone="wheat"
              tear="tb"
              variant={3}
              aria-hidden={true}
              className="hero-stamp absolute -bottom-4 right-3 -rotate-[4deg] sm:right-6 lg:-bottom-6 lg:-right-4"
              innerClassName="px-5 py-3 sm:px-6 sm:py-4"
            >
              <span className="display worn block text-[1.9rem] leading-none sm:text-[3.2rem]">Verhuurd</span>
            </Sheet>

            {/* What is left of the listing after the rip */}
            <Sheet
              tone="red"
              tear="r"
              rim="rim-x"
              aria-hidden={true}
              className="hero-scrap absolute -left-3 top-3 w-[7.5rem] -rotate-[7deg] sm:w-[9rem] lg:-left-6"
              innerClassName="overflow-hidden py-2 pl-4 pr-6"
            >
              <span className="display worn block whitespace-nowrap text-[2.2rem] leading-none sm:text-[2.7rem]">Te ko</span>
            </Sheet>

            {/* Motion only: the TE KOOP listing over the building, ripped off on load */}
            <div aria-hidden="true" className="rip-cover motion-layer pointer-events-none absolute -inset-2 z-20">
              {(["rip-a", "rip-b"] as const).map((half) => (
                <div key={half} className={`rip-piece ${half} absolute inset-0`}>
                  <div className="sheet tone-red tear-tb flex h-full flex-col justify-between p-6 sm:p-10">
                    <span className="display worn block text-[5.5rem] leading-[0.8] sm:text-[8rem] lg:text-[11rem]">
                      Te
                      <br />
                      koop
                    </span>
                    <span className="bill block uppercase text-chalk/85">Vrij opleverbaar · Bezichtiging op afspraak</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The offer */}
          <div className="hero-sheet relative z-10 order-2 -mt-3 lg:order-1 lg:col-span-7 lg:mt-0">
            <Sheet tone="chalk" tear="tb" className="lg:-rotate-[0.6deg]" innerClassName="px-5 pb-10 pt-8 sm:px-10 lg:px-12 lg:pb-11 lg:pt-11">
              <h1 id="hero-title" className="hero-title display t-hero-tight text-ink">
                {home("headline")} <span className="block text-red">{home("headlineAccent")}</span>
              </h1>
              <div className="flex flex-col">
                <p className="lead order-2 mt-6 text-ink-soft sm:order-1 sm:mt-5 lg:mt-6">{home("support")}</p>
                <div className="hero-form order-1 mt-6 sm:order-2 sm:mt-7 lg:mt-8">
                  <h2 className="sr-only">{home("formTitle")}</h2>
                  <LeadForm variant="compact" />
                </div>
              </div>
            </Sheet>
          </div>
        </div>
      </section>

      {/* ── NOT NEEDED: the bills that come down ───────────── */}
      <section className="not-needed relative py-[var(--section)]" aria-labelledby="nn-title">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="relative z-20 lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 id="nn-title" className="display t-1 max-w-[11ch]">
                {nn("title")}
              </h2>
              <p className="lead mt-6 text-ink-soft">{nn("intro")}</p>
              <figure className="nn-photo mt-10 max-w-[15rem] sm:max-w-[18rem] lg:mt-12">
                <Sheet tone="chalk" tear="tb" variant={2} className="-rotate-[2.5deg]" innerClassName="p-3.5 pb-4 pt-6">
                  <div className="halftone relative aspect-[3/4]" style={{ ["--tone" as string]: "var(--chalk)" }}>
                    <Image
                      src="/images/for-sale-bin.jpg"
                      alt={nn("photoAlt")}
                      fill
                      sizes="(min-width: 640px) 26rem, 22rem"
                      className="origin-[60%_35%] scale-[1.6] object-cover object-[60%_35%]"
                    />
                  </div>
                </Sheet>
                <figcaption className="bill mt-3 text-ink-soft">{nn("photoCaption")}</figcaption>
              </figure>
            </div>
          </div>

          <ol className="grid gap-7 lg:col-span-7 lg:gap-9">
            {bills.map((b, i) => (
              <li key={b.bill} className={`nn-bill relative ${billShape[i]}`}>
                <Sheet tone="chalk" tear="tb" innerClassName="px-6 py-10 sm:px-10 sm:py-12">
                  <h3 className="display t-2 text-ink-soft line-through decoration-red decoration-[4px]">
                    {b.bill}
                  </h3>
                  <p className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                    <strong className="serif shrink-0 text-[1.9rem] font-normal text-red">{nn("label")}</strong>
                    <span className="text-[1.0625rem] text-ink-soft sm:text-lg">{b.reason}</span>
                  </p>
                </Sheet>

                {/* Motion only: the listing bill pasted over the reason, torn in two */}
                <div aria-hidden="true" className="bill-top motion-layer rim-flat absolute -inset-x-1 -inset-y-1 z-10">
                  {(["split-a", "split-b"] as const).map((half) => (
                    <div key={half} className={`bill-piece ${half} absolute inset-0`}>
                      <Sheet
                        tone={billTones[i]}
                        tear="tb"
                        rim="none"
                        className="h-full"
                        innerClassName="flex h-full flex-col justify-center px-6 sm:px-9"
                      >
                        <span className="display worn block text-[clamp(2.4rem,1.6rem+2.6vw,4rem)] leading-[0.88]">
                          {b.bill}
                        </span>
                      </Sheet>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── PROCESS: three bills on one line ───────────────── */}
      <section className="process relative overflow-hidden" aria-labelledby="process-title">
        <div className="process-pin flex flex-col justify-center py-[var(--section)]">
          <div className="shell">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 id="process-title" className="display t-1 max-w-[12ch]">
                {process("title")}
              </h2>
              <div className="max-w-sm lg:pb-2">
                <p className="text-ink-soft">{process("intro")}</p>
                <Link href="/how-it-works" className="text-link mt-3 inline-flex items-center gap-2">
                  {process("more")}
                  <Arrow className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <ol className="process-line mt-14 grid gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-0">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={`process-step relative ${
                    i === 0
                      ? "lg:-rotate-[1.5deg]"
                      : i === 1
                        ? "lg:-ml-6 lg:mt-10 lg:rotate-[1deg]"
                        : "lg:-ml-6 lg:mt-4 lg:-rotate-[0.6deg]"
                  }`}
                  style={{ zIndex: i + 1 }}
                >
                  <Sheet
                    tone={i === 2 ? "indigo" : i === 1 ? "wheat" : "chalk"}
                    tear="tb"
                    innerClassName="flex flex-col px-7 py-10 sm:px-9 lg:pb-12"
                  >
                    <span
                      className={`display block text-[6.5rem] leading-[0.75] lg:text-[8.5rem] ${
                        i === 2 ? "text-wheat" : "text-red"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="display t-3 mt-7">{s.title}</h3>
                    <p className={`mt-3 ${i === 2 ? "text-chalk/90" : "text-ink-soft"}`}>{s.body}</p>
                  </Sheet>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── LAW: koop breekt geen huur ─────────────────────── */}
      <section className="law relative py-10 lg:py-16" aria-labelledby="law-title">
        <Sheet tone="indigo" tear="tb" rim="rim" className="law-poster" innerClassName="py-[calc(var(--section)*0.9)]">
          <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 id="law-title" className="law-title serif text-[clamp(3rem,1.6rem+5vw,6rem)] text-chalk">
                <span lang="nl">{law("titleNl")}</span>
              </h2>
              <p lang="de" className="serif mt-4 text-[clamp(1.7rem,1.2rem+1.8vw,2.75rem)] text-wheat">
                {law("titleDe")}
              </p>
              <p className="display t-3 mt-8 text-chalk">{law("translation")}</p>
              <p className="bill mt-3 uppercase text-chalk/80">{law("refs")}</p>
              <p className="lead mt-8 text-chalk/90">{law("body")}</p>
            </div>
            <figure className="law-photo relative lg:col-span-5 lg:pt-6">
              <Sheet tone="chalk" tear="tb" className="ml-10 rotate-[2deg] sm:ml-24 lg:ml-0" innerClassName="p-4 pb-6 pt-7">
                <div className="halftone relative aspect-[4/3] lg:aspect-[4/5]" style={{ ["--tone" as string]: "var(--chalk)" }}>
                  <Image
                    src="/images/courtyard.jpg"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 34vw, 92vw"
                    className="object-cover object-[30%_50%]"
                  />
                </div>
              </Sheet>
              <Sheet
                tone="wheat"
                tear="tb"
                variant={3}
                className="law-bells absolute -bottom-8 left-0 w-[42%] -rotate-[5deg] sm:-bottom-10 lg:-left-16 lg:w-[46%]"
                innerClassName="p-3 pb-3.5 pt-5"
              >
                <div className="halftone relative aspect-[5/7]" style={{ ["--tone" as string]: "var(--wheat)" }}>
                  <Image
                    src="/images/doorbell-panel.jpg"
                    alt={law("bellsAlt")}
                    fill
                    sizes="(min-width: 1024px) 16vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <p className="display mt-2.5 text-[1.15rem] leading-none text-ink sm:text-[1.4rem]">{law("bellsCaption")}</p>
              </Sheet>
              <figcaption className="bill mt-6 pl-[50%] text-chalk/75 sm:mt-8 lg:pl-[40%]">
                {law("photoCaption")}
              </figcaption>
            </figure>
          </div>
        </Sheet>
      </section>

      {/* ── WHAT WE BUY ────────────────────────────────────── */}
      <section className="buy py-[var(--section)]" aria-labelledby="buy-title">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="buy-title" className="display t-1">
              {buy("title")}
            </h2>
            <p className="lead mt-6 text-ink-soft">{buy("intro")}</p>
            <Sheet tone="wheat" tear="tb" className="mt-10 -rotate-[1.2deg] lg:mt-14" innerClassName="px-6 py-7 sm:px-8">
              <p className="serif text-[1.45rem] leading-snug">{buy("condition")}</p>
            </Sheet>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Sheet tone="chalk" tear="tb" className="lg:rotate-[0.4deg]" innerClassName="px-6 py-10 sm:px-10">
            <ul>
              {buyItems.map((b) => (
                <li
                  key={b.name}
                  className="buy-row relative grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-x-5 gap-y-1 py-5 first:pt-0 [&:first-child>.buy-rule]:hidden sm:grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1.15fr)] sm:gap-x-7"
                >
                  <span aria-hidden="true" className="buy-rule absolute inset-x-0 top-0 h-[2px] origin-left bg-ink" />
                  <div
                    className="buy-thumb halftone relative row-span-2 aspect-square sm:row-span-1"
                    style={{ ["--tone" as string]: "var(--chalk)" }}
                  >
                    <Image src={b.photo} alt="" fill sizes="7rem" className="object-cover" />
                  </div>
                  <h3 className="display t-3 self-end hyphens-auto [overflow-wrap:anywhere] sm:self-center">{b.name}</h3>
                  <p className="self-start text-ink-soft sm:self-center">{b.note}</p>
                </li>
              ))}
            </ul>
            <p className="bill mt-6 text-ink-soft">{buy("photoCaption")}</p>
            </Sheet>
          </div>
        </div>
      </section>

      {/* ── FAQ TEASER ─────────────────────────────────────── */}
      <section className="pb-[var(--section)]" aria-labelledby="faq-title">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <h2 id="faq-title" className="display t-2">
              {faqT("title")}
            </h2>
            <Link href="/faq" className="text-link mt-5 inline-flex items-center gap-2">
              {faqT("all")}
              <Arrow className="h-4 w-4" />
            </Link>
          </div>
          <Sheet tone="chalk" tear="tb" className="lg:col-span-7 lg:col-start-6 lg:-rotate-[0.5deg]" innerClassName="px-6 py-8 sm:px-10 sm:py-10">
            {questions.map((q) => (
              <details key={q.q} className="faq-item">
                <summary>
                  {q.q}
                  <span className="plus" aria-hidden="true" />
                </summary>
                <p className="answer">{q.a}</p>
              </details>
            ))}
          </Sheet>
        </div>
      </section>

      <CloseBand />
    </HomeMotion>
  );
}
