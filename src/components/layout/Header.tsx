"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Stack", href: "#stack" },
] as const;

export function Header({
  logoUrl = PROFILE.logoUrl,
  resumeUrl = PROFILE.resumeUrl,
}: {
  logoUrl?: string;
  resumeUrl?: string;
}) {
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-obsidian/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
        {/* Logo only */}
        <Link
          href="/"
          aria-label="Vicky Sharma — Home"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              scrollTo(0, 0);
            }
          }}
          className="inline-flex items-center focus:outline-none"
        >
          <Image
            src={logoUrl}
            alt="VS"
            width={40}
            height={40}
            unoptimized={logoUrl.startsWith("http")}
            className="h-9 w-9 object-contain transition-transform duration-200 hover:scale-105"
            priority
          />
        </Link>

        {/* Navigation */}
        <nav aria-label="Primary" className="flex items-center gap-6 md:gap-8">
          <ul className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={isHome ? link.href : `/${link.href}`}
                  onClick={(e) => {
                    if (isHome) {
                      e.preventDefault();
                      scrollTo(link.href, -48);
                    }
                  }}
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted transition-colors duration-200 hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className={`font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 hover:text-ink ${
                  pathname === "/contact" ? "text-accent" : "text-muted"
                }`}
              >
                Contact
              </Link>
            </li>
          </ul>

          <a
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 border border-white/[0.14] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            Resume
            <ArrowUpRight className="h-3 w-3" strokeWidth={1.75} />
          </a>
        </nav>
      </div>
    </header>
  );
}
