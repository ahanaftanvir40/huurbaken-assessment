import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Sheet } from "./Sheet";
import { Arrow } from "./icons/Arrow";

export function CloseBand() {
  const close = useTranslations("close");
  return (
    <section className="close relative pb-[calc(var(--section)*0.8)] pt-6" aria-labelledby="close-title">
      <div className="shell relative">
        <Sheet
          tone="ink"
          tear="tb"
          aria-hidden={true}
          className="pointer-events-none absolute -top-[7rem] right-[7%] hidden w-[23rem] rotate-[5deg] md:block"
          innerClassName="px-8 pb-24 pt-7"
        >
          <span className="display worn block whitespace-nowrap text-[4.4rem] text-chalk/90">Verkocht?</span>
        </Sheet>
        <Sheet
          tone="red"
          tear="tb"
          className="close-poster relative -rotate-[0.6deg]"
          innerClassName="px-6 py-16 sm:px-12 lg:px-16 lg:py-20"
        >
          <h2 id="close-title" className="display t-1 max-w-[12ch] text-chalk">
            {close("title")}
          </h2>
          <p className="lead mt-6 text-chalk/90">{close("body")}</p>
          <span className="slip-wrap mt-10 inline-block">
            <Link href="/contact" className="slip slip-chalk">
              {close("cta")}
              <Arrow />
            </Link>
          </span>
        </Sheet>
      </div>
    </section>
  );
}
