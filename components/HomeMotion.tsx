"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

// Play once, never reverse. Deliberately not `once: true`: a once-trigger
// kills itself when created already past its start (e.g. arriving on a
// page that is still scrolled down after a language switch), and in
// GSAP 3.15 that mutates ScrollTrigger's list mid-refresh and throws.
const PLAY_ONCE = "play none none none";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase);

// A rip: slow first give, a fast pull, then it catches and settles.
const RIP = CustomEase.create("rip", "M0,0 C0.32,0 0.42,0.18 0.56,0.5 0.68,0.78 0.82,1.03 1,1");

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1024px)",
        },
        (ctx) => {
          const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };
          if (!motion) {
            // Motion-only layers are hidden by CSS when the motion class is absent;
            // make sure nothing stays covered if the preference flips mid-session.
            gsap.set(q(".motion-layer"), { display: "none" });
            return;
          }

          /* ── 1. Hero: the TE KOOP listing is ripped off the building ──
             The offer is readable from the first frame; only the picture
             is covered, and the paper stays opaque until it has left. */
          const [pieceA, pieceB] = q(".rip-piece");
          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });

          intro
            .from(q(".hero-sheet > div:first-child"), {
              rotation: -1.6,
              y: 14,
              duration: 1.1,
              transformOrigin: "0% 0%",
            })
            .to(
              pieceA,
              { xPercent: -38, yPercent: -70, rotation: -18, duration: 1.05, ease: RIP, force3D: true },
              0.45,
            )
            .to(
              pieceB,
              { xPercent: 30, yPercent: 78, rotation: 12, duration: 1.15, ease: RIP, force3D: true },
              0.53,
            )
            .set([pieceA, pieceB], { autoAlpha: 0 })
            .set(q(".rip-cover"), { display: "none" })
            .from(q(".hero-poster"), { scale: 1.03, rotation: 0, duration: 1.2 }, 0.75)
            .from(q(".hero-scrap"), { rotation: -18, xPercent: -20, duration: 0.9 }, 0.85)
            .from(
              q(".hero-stamp"),
              { scale: 1.3, rotation: -14, autoAlpha: 0, duration: 0.6, ease: "back.out(1.8)" },
              1.25,
            );

          /* ── 2. Not needed: each listing bill is torn in two when reached ─
             The paper stays opaque the whole way; the halves are pulled apart
             and off the bill, and only hidden once they have cleared it. */
          q(".nn-bill").forEach((bill, i) => {
            const top = bill.querySelector(".bill-top");
            const [left, right] = bill.querySelectorAll(".bill-piece");
            if (!top || !left || !right) return;
            const lift = i % 2 === 0 ? -1 : 1;
            gsap
              .timeline({
                scrollTrigger: { trigger: bill, start: "top 68%", toggleActions: PLAY_ONCE },
                onComplete: () => gsap.set(top, { display: "none" }),
              })
              // The left half lifts up and away, never across the heading column.
              .to(left, {
                xPercent: -gsap.utils.random(6, 14),
                yPercent: -gsap.utils.random(105, 135),
                rotation: -gsap.utils.random(8, 14),
                transformOrigin: "0% 50%",
                duration: 1,
                ease: RIP,
                force3D: true,
              })
              .to(
                right,
                {
                  xPercent: gsap.utils.random(70, 95),
                  yPercent: lift * gsap.utils.random(30, 60),
                  rotation: gsap.utils.random(9, 16),
                  transformOrigin: "100% 50%",
                  duration: 1.05,
                  ease: RIP,
                  force3D: true,
                },
                0.06,
              )
              .set([left, right], { autoAlpha: 0 });
          });

          // The discarded sign is pasted beside the heading as it arrives.
          gsap.from(q(".nn-photo"), {
            y: 50,
            rotation: -9,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: { trigger: q(".nn-photo")[0], start: "top 88%", toggleActions: PLAY_ONCE },
          });

          /* ── 3. Process: bills pasted onto one line ───────────────── */
          const steps = q(".process-step");
          if (desktop) {
            const paste = gsap.timeline({
              scrollTrigger: {
                trigger: q(".process")[0],
                start: "top top",
                end: "+=120%",
                pin: q(".process-pin")[0],
                scrub: 0.6,
                anticipatePin: 1,
              },
              defaults: { ease: "power2.out" },
            });
            paste
              .from(steps[1], { xPercent: 115, yPercent: -14, rotation: 9, duration: 1 })
              .from(steps[2], { xPercent: 125, yPercent: 12, rotation: -8, duration: 1 }, ">-0.15")
              .to({}, { duration: 0.35 });
          } else {
            steps.forEach((step) => {
              gsap.from(step, {
                y: 40,
                rotation: gsap.utils.random(-3, 3),
                duration: 0.9,
                ease: "expo.out",
                scrollTrigger: { trigger: step, start: "top 85%", toggleActions: PLAY_ONCE },
              });
            });
          }

          /* ── 4. Law: the poster is brushed on, the line set in ─────── */
          const lawPoster = q(".law-poster .sheet")[0];
          gsap.from(lawPoster, {
            clipPath: "inset(0% 0% 0% 100%)",
            duration: 1.2,
            ease: "expo.inOut",
            scrollTrigger: { trigger: lawPoster, start: "top 75%", toggleActions: PLAY_ONCE },
            clearProps: "clipPath",
          });
          SplitText.create(q(".law-title")[0], {
            type: "words",
            mask: "words",
            autoSplit: true,
            onSplit(self) {
              return gsap.from(self.words, {
                yPercent: 110,
                duration: 0.9,
                stagger: 0.07,
                ease: "expo.out",
                scrollTrigger: { trigger: lawPoster, start: "top 60%", toggleActions: PLAY_ONCE },
              });
            },
          });
          gsap.from(q(".law-photo"), {
            y: 60,
            rotation: 6,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: lawPoster, start: "top 55%", toggleActions: PLAY_ONCE },
          });

          // The doorbell panel is slapped over the room photo, last.
          gsap.from(q(".law-bells"), {
            scale: 1.12,
            rotation: -14,
            yPercent: 12,
            duration: 0.7,
            ease: "back.out(1.7)",
            delay: 0.35,
            scrollTrigger: { trigger: lawPoster, start: "top 55%", toggleActions: PLAY_ONCE },
          });

          /* ── 5. What we buy: the rules are drawn in ────────────────── */
          const played = new WeakSet<Element>();
          ScrollTrigger.batch(q(".buy-rule"), {
            start: "top 90%",
            onEnter: (entered) => {
              const els = entered.filter((el) => !played.has(el));
              els.forEach((el) => played.add(el));
              if (!els.length) return;
              gsap.from(els, { scaleX: 0, duration: 0.8, ease: "expo.out", stagger: 0.08 });
            },
          });

          /* ── 6. Close: the last poster is slapped onto the wall ───── */
          gsap.from(q(".close-poster"), {
            scale: 1.06,
            rotation: -3,
            yPercent: 6,
            duration: 0.75,
            ease: "back.out(1.6)",
            scrollTrigger: { trigger: q(".close")[0], start: "top 75%", toggleActions: PLAY_ONCE },
          });
        },
      );
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
