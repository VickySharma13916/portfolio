import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { ContactForm } from "@/components/sections/ContactForm";
import { getPortfolioData } from "@/lib/sheets";

export const metadata: Metadata = {
  title: "Contact — Vicky Sharma",
  description:
    "Get in touch with Vicky Sharma for Frontend Engineer roles, contract architecture, or technical discussions.",
};

export default async function ContactPage() {
  const { profile } = await getPortfolioData();

  return (
    <main className="min-h-screen bg-obsidian text-ink">
      <Header logoUrl={profile.logoUrl} resumeUrl={profile.resumeUrl} />

      <section className="mx-auto max-w-[1440px] px-6 pt-32 pb-24 md:px-10 lg:px-14 lg:pt-40">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted transition-colors duration-200 hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Back to Portfolio
        </Link>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: copy & direct channels */}
          <div className="lg:col-span-5">
            <p className="mb-5 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              <span className="text-accent">04</span>
              <span className="h-px w-8 bg-white/[0.16]" />
              <span>Contact</span>
            </p>
            <h1 className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink">
              Let&apos;s build something fast<span className="text-accent">.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Open to Frontend Engineer roles (Next.js, React, TypeScript) and
              selective contract work.
            </p>

            <div className="mt-10 space-y-5 border-t border-white/[0.08] pt-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-sm text-ink transition-colors hover:text-accent"
                >
                  {profile.email}
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Profiles
                </p>
                <div className="mt-2 flex flex-wrap gap-5">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink transition-colors hover:text-accent"
                  >
                    GitHub <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink transition-colors hover:text-accent"
                  >
                    LinkedIn <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={profile.x}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-ink transition-colors hover:text-accent"
                  >
                    X <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  Base
                </p>
                <p className="mt-1 font-mono text-sm text-ink">
                  {profile.location} · Open to Remote
                </p>
              </div>
            </div>
          </div>

          {/* Right column: interactive form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
