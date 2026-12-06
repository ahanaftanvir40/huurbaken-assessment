import type { ReactNode } from "react";
import { Sheet } from "./Sheet";

type Props = {
  title: string;
  lead?: string;
  poster: string;
  posterTone?: "red" | "indigo" | "ink" | "wheat";
  children?: ReactNode;
};

/** A subpage opener: a torn chalk sheet pasted across an older street poster. */
export function PageHero({ title, lead, poster, posterTone = "red", children }: Props) {
  return (
    <section className="page-hero relative isolate overflow-hidden pb-[calc(var(--section)*0.6)] pt-10 lg:pt-16">
      <Sheet
        tone={posterTone}
        tear="b"
        aria-hidden={true}
        className="page-poster pointer-events-none absolute -right-10 top-0 w-[30rem] rotate-[2.5deg] select-none sm:w-[38rem] lg:right-[2%] lg:w-[46rem]"
        innerClassName="px-8 pb-12 pt-10"
      >
        <span className="display block whitespace-nowrap text-[7rem] leading-[0.8] opacity-95 sm:text-[9rem] lg:text-[12rem]">
          {poster}
        </span>
      </Sheet>
      <div className="shell relative pt-24 sm:pt-32 lg:pt-28">
        <Sheet tone="chalk" tear="tb" className="page-sheet max-w-[58rem] -rotate-[0.6deg]" innerClassName="px-6 py-12 sm:px-12 lg:px-14 lg:py-14">
          <h1 className="display t-1 max-w-[14ch]">{title}</h1>
          {lead ? <p className="lead mt-6 text-ink-soft">{lead}</p> : null}
          {children}
        </Sheet>
      </div>
    </section>
  );
}
