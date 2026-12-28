"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Link from "next/link";
import { PROFILE, STACK_GROUPS, type StackGroup } from "@/data/portfolio";
import type { ProfileData } from "@/lib/sheets";

export function StackAndContact({
  profile = PROFILE,
  stack = STACK_GROUPS,
}: {
  profile?: ProfileData;
  stack?: StackGroup[];
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement("textarea");
      input.value = profile.email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <>
      {/* Technical Stack index */}
      <section
        id="stack"
        className="relative hairline-b bg-obsidian py-24 md:py-28"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                <span className="text-accent">03</span>
                <span className="h-px w-8 bg-white/[0.16]" />
                <span>Technical Stack</span>
              </p>
              <h2 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
                Tools used in production.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] border-y border-white/[0.08] md:grid-cols-2 md:divide-y-0 lg:grid-cols-4">
            {stack.map((group, idx) => (
              <div
                key={group.index}
                className={`py-8 md:px-6 md:py-10 first:md:pl-0 last:md:pr-0 ${
                  idx > 0 ? "lg:border-l lg:border-white/[0.08]" : ""
                } ${idx % 2 === 1 ? "md:border-l md:border-white/[0.08]" : ""} ${
                  idx >= 2 ? "md:border-t md:border-white/[0.08] lg:border-t-0" : ""
                }`}
              >
                <p className="font-mono text-[11px] text-accent">
                  {group.index}
                </p>
                <h3 className="mt-2 font-display text-lg font-medium tracking-[-0.01em] text-ink">
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="font-mono text-xs text-muted transition-colors duration-150 hover:text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="relative bg-obsidian pt-24 pb-12 md:pt-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <p className="mb-6 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="text-accent">04</span>
            <span className="h-px w-8 bg-white/[0.16]" />
            <span>Contact</span>
          </p>

          <h2 className="font-display text-[clamp(2.8rem,8.5vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.04em] text-ink">
            Let&apos;s build
            <br />
            something fast<span className="text-accent">.</span>
          </h2>

          <div className="mt-10">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-obsidian transition-colors duration-200 hover:bg-accent"
            >
              Open Contact Form
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.08] pt-10 md:grid-cols-3 md:gap-12">
            {/* Email */}
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Email
              </p>
              <button
                type="button"
                onClick={handleCopy}
                className="mt-2.5 inline-flex max-w-full items-center gap-2 font-mono text-sm text-ink transition-colors duration-200 hover:text-accent"
              >
                <span className="truncate">{profile.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={2} />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-muted" strokeWidth={1.75} />
                )}
              </button>
              <p className="mt-1.5 font-mono text-[10px] text-muted">
                {copied ? "Copied to clipboard" : "Click to copy"}
              </p>
            </div>

            {/* Social Links */}
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Profiles
              </p>
              <ul className="mt-2.5 space-y-2">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-ink transition-colors duration-200 hover:text-accent"
                  >
                    <span className="truncate">{profile.githubLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-ink transition-colors duration-200 hover:text-accent"
                  >
                    <span className="truncate">{profile.linkedinLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-sm text-ink transition-colors duration-200 hover:text-accent"
                  >
                    <span className="truncate">{profile.xLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                  </a>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                Base
              </p>
              <p className="mt-2.5 font-mono text-sm text-ink">
                {profile.location}
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                Open to Remote
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
            <p className="font-mono text-[11px] text-muted">
              © {new Date().getFullYear()} {profile.name}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
