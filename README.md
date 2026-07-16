# Standard Model Academy

**Standard Model Academy** is a multi-page interactive learning platform for exploring particle physics from atoms and quarks through quantum fields, forces, the Higgs mechanism, and open questions beyond the Standard Model.

The interface uses a detector-inspired **Field Atlas** design system with a persistent instrument rail, scientific visualizations, interactive laboratories, animated motion lessons, and sequential learning gates.

## Core experience

| Area | What it provides |
|---|---|
| Mission control | Current lesson, course telemetry, and direct access to the active learning objective |
| Course map | Eighteen structured lessons grouped into six conceptual modules |
| Lesson notebooks | Intuition-first explanations, equations, historical context, misconceptions, sources, and assessments |
| Particle atlas | Filterable particle families with charges, masses, spins, and force participation |
| Visual laboratory | Atom-to-nucleus-to-proton-to-quark drill-down, collision views, tooltips, and optional sound cues |
| Motion lessons | Animated explainers for decay, photon exchange, and quark confinement |
| Progress observatory | Completion percentages, module telemetry, earned badges, attempts, and lesson-unlock chronology |

## Learning progression

Lessons unlock sequentially. A learner must pass the current lesson’s assessment before the next lesson becomes available. Quiz answers are shuffled at the beginning of every attempt and reshuffled on retry, while grading continues to use canonical answer identities. Progress, attempts, saved answers, and unlock state are stored locally in the browser.

## Technology

The application uses React 19, TypeScript, Vite, Tailwind CSS 4, Wouter, Radix UI primitives, Lucide icons, and Framer Motion. It is a static frontend and does not require a database or backend service for the current progress model.

## Run locally

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## Validate a change

```bash
pnpm check
pnpm build
```

The first command runs TypeScript validation. The second creates the production bundle.

## Project structure

```text
client/
  src/
    components/   Shared interface and navigation components
    contexts/     Persistent learner-progress state
    data/         Complete typed course curriculum
    pages/        Route-level learning experiences
server/           Static production server wrapper
shared/           Shared compatibility types
```

## Routes

| Route | Purpose |
|---|---|
| `/` | Mission control dashboard |
| `/course` | Complete gated course map |
| `/lesson/:id` | Individual lesson notebook and assessment |
| `/atlas` | Interactive particle atlas |
| `/lab` | Scientific visualization laboratory |
| `/videos` | Motion-learning library |
| `/progress` | Progress observatory |

## Visual assets and hosting

The current project references generated scientific artwork through Manus-managed `/manus-storage/` paths. These assets work with the associated Manus WebDev project. If the application is hosted elsewhere, migrate those files to the target host and update the corresponding image URLs.

## Content references

The course links to authoritative educational material from CERN, NASA, OpenStax, and Fermilab. The research record used during course authoring is available in [`research-notes.md`](./research-notes.md), while the committed visual and interaction direction is documented in [`ideas.md`](./ideas.md).

## License

No license has been selected. All rights are reserved by the repository owner unless a license is added later.
