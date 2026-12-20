# krishnaraj-dev — Interactive Engineering Portfolio

Personal Software Engineering portfolio for **Krishnaraj Singh** (`@Krishnaraj-06`), deployed live at **[krishnaraj-dev.vercel.app](https://krishnaraj-dev.vercel.app)**.

## Highlights

- **Tactile Paper & Dark Studio Theme:** Warm light palette (`#F4F3EF`) paired with a circular View Transition reveal and ring/sparkle animation when switching between Light and Dark themes.
- **Interactive 3D Workstation (`Desk3DRoom`):** Compact Three.js workstation with pointer parallax, toggleable desk lamp, and clickable monitor telemetry cycling through shipped systems.
- **Cursor Companion (`Mochi`):** Top-corner companion below the header that walks step-by-step toward your pointer using frame-delta velocity and celebrates theme switches.
- **Engineering Sandboxes (`ServicesAccordion`):** Interactive demos for rate limiting & Haversine geofencing, deterministic vs. LLM checks, and polyglot retrieval pipelines.
- **Flagship Project Specs & Command Palette (`Ctrl/Cmd + K`):** Deep-linkable native `<dialog>` architecture breakdowns, keyboard navigation, and 1-page A4 ATS resume (`/resume.pdf`).

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling:** Tailwind CSS v4, `light-dark()` CSS color tokens, View Transitions API
- **3D & UI:** Three.js, Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

Verify lint and production build before deploying:

```bash
npm run lint
npm run build
```

## License

Released under the [MIT License](./LICENSE).
