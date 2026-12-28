"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export function SelectedWork({
  projects = PROJECTS,
}: {
  projects?: ProjectItem[];
}) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-work-row]");

      rows.forEach((row) => {
        const inner = row.querySelectorAll("[data-work-reveal]");
        gsap.fromTo(
          inner,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              once: true,
            },
          }
        );

        const rule = row.querySelector("[data-work-rule]");
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.out",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: row,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative hairline-b bg-obsidian py-24 md:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-8 pb-16 md:pb-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-5 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="text-accent">01</span>
              <span className="h-px w-8 bg-white/[0.16]" />
              <span>Selected Work</span>
            </p>
            <h2 className="font-display text-[clamp(2.1rem,4.6vw,4rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ink">
              Production systems &amp; browser tooling.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono text-xs leading-relaxed text-muted">
              Four shipped case studies spanning canvas editors, local-first
              desktop clients, and regulated fintech infrastructure.
            </p>
          </div>
        </div>

        {/* Asymmetric editorial case-study rows */}
        <div className="space-y-0">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              data-work-row
              data-cursor="project"
              className="group relative py-12 md:py-16 lg:py-20"
            >
              {/* Animated top hairline */}
              <div
                data-work-rule
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-white/[0.1] will-change-transform"
              />

              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left column: index & meta */}
                <div
                  data-work-reveal
                  className="flex flex-row items-baseline justify-between lg:col-span-3 lg:flex-col lg:justify-start lg:gap-3"
                >
                  <span className="font-mono text-sm font-medium tracking-[0.06em] text-accent">
                    {project.index}
                  </span>
                  <div className="space-y-1 text-right lg:text-left">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink/80">
                      {project.category}
                    </p>
                    <p className="font-mono text-[11px] text-muted">
                      {project.year} · {project.role}
                    </p>
                  </div>
                </div>

                {/* Middle column: title & engineering narrative */}
                <div data-work-reveal className="lg:col-span-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[clamp(1.7rem,3vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.025em] text-ink transition-colors duration-200 group-hover:text-white">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-2 h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                  </div>

                  <p className="mt-5 max-w-[60ch] text-[15px] leading-relaxed text-ink/85 md:text-base">
                    {project.summary}
                  </p>

                  <p className="mt-4 max-w-[60ch] border-l border-white/[0.12] pl-4 text-sm leading-relaxed text-muted">
                    {project.architecture}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/[0.08] bg-surface px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:border-white/[0.16] group-hover:text-ink/90"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.links && project.links.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-4">
                      {project.links.map((link) => (
                        <a
                          key={link.url + link.label}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors duration-200 hover:text-accent"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                {/* Right column: compact metrics */}
                <div
                  data-work-reveal
                  className="flex flex-col justify-between lg:col-span-3 lg:border-l lg:border-white/[0.08] lg:pl-8"
                >
                  <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1 lg:gap-5">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                          {metric.label}
                        </dt>
                        <dd className="mt-1 font-mono text-sm font-medium text-ink md:text-[15px]">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {project.highlight ? (
                    <p className="mt-6 hidden font-mono text-[11px] text-muted lg:block">
                      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
                      {project.highlight}
                    </p>
                  ) : null}
                </div>
              </div>

              {idx === projects.length - 1 ? (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-white/[0.1]"
                />
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
