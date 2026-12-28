"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

const SUBJECT_OPTIONS = [
  "Frontend Engineering Role",
  "Contract / Advisory",
  "Fintech / Architecture Discussion",
  "General Inquiry",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message, website }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not submit your message. Please try again.");
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      setSubject(SUBJECT_OPTIONS[0]);
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again or email directly.");
    }
  };

  if (status === "success") {
    return (
      <div className="border border-white/[0.12] bg-surface p-8 md:p-10">
        <div className="flex items-center gap-3 text-accent">
          <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
          <span className="font-mono text-xs uppercase tracking-[0.12em]">
            Message Logged
          </span>
        </div>
        <h2 className="mt-5 font-display text-2xl font-medium tracking-[-0.02em] text-ink md:text-3xl">
          Thanks for reaching out.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          Your message has been received. I usually reply within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 inline-flex items-center gap-2 border border-white/[0.16] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.08em] text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 border border-white/[0.1] bg-surface/50 p-6 md:p-10"
      noValidate
    >
      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-2 w-full border border-white/[0.12] bg-obsidian px-4 py-3 font-sans text-sm text-ink placeholder:text-muted/50 focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
          >
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-2 w-full border border-white/[0.12] bg-obsidian px-4 py-3 font-sans text-sm text-ink placeholder:text-muted/50 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
        >
          Topic
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="mt-2 w-full border border-white/[0.12] bg-obsidian px-4 py-3 font-mono text-xs text-ink focus:border-accent focus:outline-none"
        >
          {SUBJECT_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-obsidian text-ink">
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-[0.1em] text-muted"
        >
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, team, or problem you are working on."
          className="mt-2 w-full resize-y border border-white/[0.12] bg-obsidian px-4 py-3 font-sans text-sm leading-relaxed text-ink placeholder:text-muted/50 focus:border-accent focus:outline-none"
        />
      </div>

      {status === "error" ? (
        <p
          role="alert"
          className="border-l-2 border-accent bg-accent/10 px-4 py-2.5 font-mono text-xs text-ink"
        >
          {errorMsg}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-obsidian transition-colors duration-200 hover:bg-accent disabled:opacity-60"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Sending
            </>
          ) : (
            <>
              Send Message
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
