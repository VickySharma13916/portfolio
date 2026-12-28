<p align="left">
  <img src="./public/vs-logo.png" alt="VS Monogram" width="44" height="44" />
</p>

# Vicky Sharma — Frontend Engineer

Frontend Engineer (3.5+ YOE, Delhi, India) building Next.js (App Router), React 19, TypeScript, multi-tenant fintech marketplaces, and 60 FPS browser tooling.

- **Live Demo:** `[Update after Vercel deploy]`
- **GitHub:** [github.com/VickySharma13916](https://github.com/VickySharma13916)
- **LinkedIn:** [linkedin.com/in/vickysharma7678](https://www.linkedin.com/in/vickysharma7678)
- **X:** [x.com/VickySharma8688](https://x.com/VickySharma8688)
- **Email:** vickysharma13916@gmail.com

---

## Architecture

```text
Browser
 ├── GET /
 │    └── Next.js Server Component (ISR revalidate: 60s)
 │         ├── Reads public Google Sheet CSV export (GOOGLE_SHEET_ID)
 │         │    Tabs: Profile, Projects, Experience, Stack
 │         └── Graceful fallback to src/data/portfolio.ts if unset or unreachable
 │
 ├── GET /contact
 │    └── Dedicated contact page + validated ContactForm
 │
 └── POST /api/contact
      └── Server-side validation + honeypot check
           └── POST -> 302 GET to GOOGLE_APPS_SCRIPT_URL
                └── Appends [Timestamp, Name, Email, Subject, Message] to Contact tab
```

---

## Highlighted Work

| Project | Domain | Key Metrics | Live Links |
| --- | --- | --- | --- |
| **Shapeo** | Browser Vector Design Tool (React 19, TypeScript, Zustand) | 60 FPS / <16ms pan, zoom, undo/redo | [Live Demo](https://shapeo.netlify.app/) |
| **Cross-LLM Workspace** | Local-First Electron Desktop Client (IPC, SQLite FTS5) | <100ms transcript indexing, 50% faster prompt benchmarking | [Live Site](https://vickysharma13916.github.io/cross-llm-workspace/) |
| **Multi-Tenant Banking Marketplaces** | Next.js Edge Subdomain Routing (Axis Bank & AU Bank) | Shipped in a 4-week sprint + 2 published Flutter SDKs | [AU Bank](https://aubank.bankco.co.in/) · [Axis Bank](https://axis.bank.bankco.co.in/) · [Marketplace](https://axis.emify.co.in/) |
| **Bankco Checkout & Gratify Engine** | SOC 2 & PCI-DSS PayU Checkout + 2FA + Gamification | +35% engagement lift | [Bankco AU](https://aubank.bankco.co.in/) · [Bankco Axis](https://axis.bank.bankco.co.in/) |

---

## Motion & Engineering Notes

- **Smooth Scroll & Scroll-Linked Motion:** Lenis synced directly to `gsap.ticker` and `ScrollTrigger.update` inside `SmoothScrollProvider`.
- **Reduced Motion:** Wrapped in Framer Motion `<MotionConfig reducedMotion="user">`; Lenis, GSAP timelines, Canvas coordinate ticks, and the custom cursor all respect `prefers-reduced-motion: reduce`.
- **Compositor-Only Animations:** Animations are restricted to `transform`, `opacity`, and `scaleX`/`scaleY`—no animated layout properties.
- **Custom Cursor:** Native-resolution 48px `VIEW` ring on desktop project rows (scales `0.4 -> 1` without pixelation), disabled on touch devices and automatically hidden on inputs.
- **Canvas Coordinate Grid:** Lightweight DPR-aware HTML5 `<canvas>` reacting to pointer movement with crosshair ticks and coordinates.
- **SEO & PWA Manifest:** Configured via `src/app/layout.tsx` (`metadataBase`, canonical URL, Open Graph, Twitter cards) and `src/app/manifest.ts` with `VS` monogram icons.

---

## Local Setup

```bash
git clone https://github.com/VickySharma13916/portfolio.git
cd portfolio
npm install
cp .env.example .env.local
```

### Environment Variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `GOOGLE_SHEET_ID` | Optional | Public Google Sheet ID for live CMS reads (`Profile`, `Projects`, `Experience`, `Stack`). Falls back to `src/data/portfolio.ts` if omitted. |
| `GOOGLE_APPS_SCRIPT_URL` | Required for `/contact` | Deployed Google Apps Script Web App URL (`/exec`) that writes submissions to the `Contact` tab. |
| `REVALIDATE_SECRET` | Optional | Reserved for optional on-demand ISR revalidation endpoints. |

### Scripts

```bash
npm run dev        # Start local development server
npm run typecheck  # Run TypeScript strict type checking (tsc --noEmit)
npm run build      # Create production Next.js build
npm run start      # Serve production build locally
```

---

## Security & Privacy

- **Server-Only Env Vars:** `GOOGLE_SHEET_ID` and `GOOGLE_APPS_SCRIPT_URL` have no `NEXT_PUBLIC_` prefix and are never exposed to the client bundle. `.env.local` is excluded via `.gitignore`.
- **Separated Sheet Access:** The CMS sheet is shared read-only (`Viewer`) for content tabs; writes are handled exclusively by the deployed Apps Script Web App targeting the `Contact` tab.
- **Server-Side Validation & Spam Control:** `/api/contact` validates name length, email format, and message length server-side and silently drops honeypot-triggered bot submissions.
- **Safe Output & External Links:** React auto-escapes all CMS strings (no `dangerouslySetInnerHTML`), `poweredByHeader` is disabled in `next.config.ts`, and external links use `rel="noreferrer"`.
