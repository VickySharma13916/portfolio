"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE, type ExperienceItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function Experience({
  experience = EXPERIENCE,
}: {
  experience?: ExperienceItem[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const line = pathRef.current;
    if (!section || !line) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: section.querySelector("[data-timeline-track]"),
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );

      const items = gsap.utils.toArray<HTMLElement>("[data-exp-item]");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: item,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative hairline-b bg-surface/40 py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <p className="mb-5 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="text-accent">02</span>
            <span className="h-px w-8 bg-white/[0.16]" />
            <span>Experience</span>
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ink">
            Four teams. Delhi, India.
          </h2>
        </div>

        {/* Scroll-linked timeline */}
        <div data-timeline-track className="relative pl-10 md:pl-16">
          {/* Base hairline + scrubbed accent line anchored from first node to end */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12px] top-[14px] bottom-[14px] w-px -translate-x-1/2 bg-white/[0.12] md:left-[16px]"
          >
            <div
              ref={pathRef}
              className="h-full w-full origin-top bg-accent will-change-transform"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <div className="divide-y divide-white/[0.08]">
            {experience.map((item, idx) => (
              <div
                key={item.id}
                data-exp-item
                className="relative grid grid-cols-1 gap-6 py-10 first:pt-2 last:pb-2 md:py-12 lg:grid-cols-12 lg:gap-10"
              >
                {/* Node marker centered precisely on the vertical axis */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[-28px] h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-accent bg-obsidian md:left-[-48px] ${
                    idx === 0 ? "top-[9px]" : "top-[45px] md:top-[53px]"
                  }`}
                />

                {/* Period & location */}
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs font-medium text-accent">
                    {item.period}
                  </p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                    {item.location}
                  </p>
                </div>

                {/* Role & bullets */}
                <div className="lg:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-ink md:text-3xl">
                      {item.company}
                    </h3>
                    <span className="font-mono text-xs text-muted">
                      {item.role}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-ink/80 md:text-[15px]">
                    {item.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm leading-relaxed text-muted"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-accent"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted/90"
                      >
                        {tag}
                        {tag !== item.tags[item.tags.length - 1] ? (
                          <span className="ml-2 text-white/[0.16]">/</span>
                        ) : null}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
