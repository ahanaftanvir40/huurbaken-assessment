"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Subpage motion: the opener sheet is pasted over its poster, later
 * sheets settle onto the wall as they arrive, and the closing poster
 * is slapped on. Content is visible by default; this only adds settle.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(q(".page-poster"), { yPercent: -18, rotation: 8, duration: 1.2 })
          .from(q(".page-sheet"), { y: 36, rotation: -3.5, duration: 1.1, transformOrigin: "0% 0%" }, 0.12);

        ScrollTrigger.batch(q(".settle"), {
          start: "top 88%",
          once: true,
          onEnter: (els) =>
            gsap.from(els, {
              y: 48,
              rotation: () => gsap.utils.random(-2.5, 2.5),
              duration: 1,
              ease: "expo.out",
              stagger: 0.09,
            }),
        });

        const close = q(".close-poster")[0];
        if (close) {
          gsap.from(close, {
            scale: 1.06,
            rotation: -3,
            yPercent: 6,
            duration: 0.75,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: close, start: "top 80%", once: true },
          });
        }
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
