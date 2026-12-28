<p align="left">
  <img src="./public/vs-logo.png" alt="VS Monogram" width="44" height="44" />
</p>

# Vicky Sharma — Frontend Engineer

Frontend Engineer (3.5+ YOE, Delhi, India) building Next.js (App Router), React 19, TypeScript, multi-tenant fintech marketplaces, and 60 FPS browser tooling.

- **Live Demo:** [vickysharma.vercel.app](https://vickysharma.vercel.app/)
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
 │         ├── Reads public Google Sheet CSV export (Profile, Projects, Experience, Stack)
 │         └── Graceful fallback to src/data/portfolio.ts if unreachable
 │
 ├── GET /contact
 │    └── Dedicated contact page + validated ContactForm
 │
 └── POST /api/contact
      └── Server-side validation + honeypot check
           └── POST -> 302 GET to Google Apps Script Web App
                └── Appends submission to private Contact tab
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
