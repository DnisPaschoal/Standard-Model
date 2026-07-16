# Standard Model Academy — Design Brainstorm

## Three stylistic approaches

### Theme Name: Field Atlas

**Very Brief Intro:** A dark scientific observatory interface combining precise editorial typography, luminous particle tracks, and instrument-panel clarity. It should feel like opening a physicist’s field notebook inside a modern detector control room.
**Probability:** 0.037

### Theme Name: Chalk & Collider

**Very Brief Intro:** A warm academic direction built from chalkboard notation, archival paper, and contemporary data graphics. It emphasizes the lineage from classroom fundamentals to frontier experiments.
**Probability:** 0.061

### Theme Name: Quantum Cabinet

**Very Brief Intro:** A museum-like visual system in which every particle is treated as a carefully catalogued specimen, using restrained labels, glassy display surfaces, and vivid scientific color coding.
**Probability:** 0.022

## Chosen approach: Field Atlas

### Design Movement

**Scientific Modernism with Retrofuturist Instrumentation.** The interface borrows the rational typography and information hierarchy of mid-century scientific publishing, then adds the luminous traces, deep optical blacks, and precise control surfaces associated with particle detectors and contemporary research instruments.

### Core Principles

1. **Clarity is the spectacle.** Scientific information remains legible and structured even when visually dramatic.
2. **Depth implies scale.** Layered fields, orbital traces, and receding grids communicate the journey from atoms to quarks without decorative clutter.
3. **Every color has a role.** Accent colors identify particle families, forces, status, and progression rather than acting as arbitrary decoration.
4. **Progress feels earned.** Locked, current, and mastered states are unmistakable, and each completed lesson visibly expands the learner’s map of physics.

### Color Philosophy

The platform begins in a near-black **deep-space navy** that evokes a detector chamber rather than generic dark mode. Warm white typography keeps long lessons readable. The ownable signature color is **Muon Lime**, a bright yellow-green used for current position, successful completion, and energized interaction. Cyan identifies electromagnetic ideas, coral identifies matter, violet identifies the weak interaction, and amber identifies the strong interaction. The palette is energetic but controlled: the brightest colors appear only where they encode meaning.

### Layout Paradigm

The application uses an **asymmetric instrument-deck layout**. A persistent narrow navigation rail anchors the left edge on desktop; a contextual header spans the workspace; and page content alternates between broad explanatory canvases and compact instrument cards. The dashboard is composed as a learning trajectory rather than a centralized grid. Lesson pages use a two-column reading layout with a sticky lesson map and an expansive content column. Mobile collapses the rail into a compact bottom-accessible menu while preserving distinct pages and clear escape routes.

### Signature Elements

1. **Particle track arcs:** thin luminous curves with collision nodes that recur in the hero, progress map, and transitions.
2. **Coordinate ticks and specimen labels:** monospaced eyebrow text, index numbers, energy-like units, and fine baseline marks add scientific precision.
3. **Field windows:** deep translucent panels whose subtle inner glow suggests a view into another physical scale; corners are selectively clipped rather than uniformly rounded.

### Interaction Philosophy

Interactions should feel like operating a calibrated instrument. Hover states reveal metadata, selected states illuminate along a track, and clicks produce immediate, brief responses. Exploration is encouraged in laboratories, while progression is intentionally constrained: future lessons remain visible but inaccessible until the current assessment is passed. Locked controls explain the prerequisite rather than silently failing.

### Animation

Motion represents physical behavior rather than ornamental drift. Particle tracks draw quickly on initial entry; electrons orbit with restrained, continuous motion; photons pulse linearly; decay products separate from a common vertex; and quark colors exchange through short gluon flashes. Interface transitions remain under 300 ms with strong ease-out timing. Richer scientific loops may continue slowly but must pause when the user chooses reduced motion. No element appears from scale zero; cards enter through short opacity and vertical translations. Progress completion produces one concise radial pulse, never confetti.

### Typography System

**Space Grotesk** is the display and navigation face, chosen for its engineered geometry and distinctive apertures. **Source Serif 4** is the lesson-reading face, providing a calm academic rhythm for longer explanations. **IBM Plex Mono** handles particle symbols, equations, metadata, indices, and instrument labels. Headlines use tight tracking and strong size contrast; paragraph width is held near 68 characters; mathematical blocks receive generous vertical space; and all-caps mono labels are used sparingly.

### Brand Essence

**An interactive field guide for curious beginners who want to see how matter, forces, fields, and symmetry fit into one connected physical picture.**
Personality: **rigorous, curious, illuminating**.

### Brand Voice

Headlines are concise and concept-led. Calls to action sound like invitations to investigate, not generic software prompts. Microcopy states prerequisites and consequences clearly.

Example headline: **“Start with what can change. End with what reality permits.”**
Example CTA: **“Enter the matter scale”** rather than “Get started.”

### Wordmark & Logo

The wordmark combines a custom narrow **STANDARD / MODEL** stacked construction with a displaced circular counter suggesting a collision vertex. The standalone logo is a bold symbol made from **three intersecting particle tracks around a central lime collision node**, with one track breaking outward to suggest discovery beyond the established model. It contains no text and must remain recognizable as a favicon.

### Signature Brand Color

**Muon Lime — `#D9FF66`**. It marks the active learning edge: the current lesson, successful quiz completion, interactive hotspots, and the central collision node in the logo.

## Learning Architecture

The platform will use distinct routes for the dashboard, curriculum, individual lessons, progress analytics, particle atlas, visual laboratory, and motion lessons. The complete 18-lesson curriculum is visible from the beginning, but only Lesson 1 is initially available. A learner passes a lesson by scoring at least 80% on its assessment. Progress is stored locally in the browser, so returning learners resume from the same point without requiring an account.

Each lesson contains a clear explanation, intuition before mathematics, equations with symbol definitions, practical examples, relevant history, connections to prior lessons, common misconceptions, a recap, and a 3–5 question assessment. The lesson view deliberately prevents next-lesson navigation until assessment requirements are met.

The visual laboratory includes an atom-to-nucleus-to-proton-to-quark drill-down, a four-forces comparison, a photon interaction scene, and animated decay processes. Motion lessons are short self-paced animated explainers with play, pause, restart, captions, and concept checkpoints.

## Style Decisions

All page and component files must carry a short header comment restating the relevant Field Atlas design rules. The build must avoid generic centered landing-page composition, purple gradients, uniform pill-shaped cards, excessive rounded corners, and Inter typography. When uncertain, ask: **Does this choice reinforce or dilute Field Atlas?**

### Accepted visual-review amendments

The desktop instrument rail already provides the persistent global shell; it must remain visible in the live interface even though full-page screenshot tooling may omit fixed chrome. Page openings now reinforce that shell with the standalone collision mark so routes remain recognizably part of the same calibrated console.

**Semantic color is operational, not decorative.** Muon Lime remains exclusive to the active learning edge, success, and primary action. Cyan identifies electromagnetic and reference material, coral identifies matter and physical scale, violet identifies weak and motion processes, and amber identifies strong-interaction and frontier material. Course modules, exploration cards, and laboratory contexts should carry these roles consistently.

**Particle tracks are structural.** Luminous arcs, collision nodes, and trajectory traces should shape course vectors and discovery cards, not appear only in the home hero.

**Scientific invitation voice.** Primary actions use physical, investigative verbs such as “enter,” “trace,” “inspect,” “scan,” “open,” and “run.” Generic product language such as “get started,” “start playback,” or “learn more” should not be introduced.

### Final refinement amendments

**Route openings carry the full identity.** Major analytical and laboratory routes pair the collision symbol with the stacked Standard Model Academy / Field Atlas construction, so the product remains ownable even when the persistent rail is visually suppressed by capture tooling.

**Scientific imagery is calibrated.** Laboratory openings use annotated specimen scans, scale axes, measurement labels, and simulated detector surfaces rather than generic cosmic wallpaper. Generated cinematic art remains reserved for the home collision-field anchor.

**Trajectories organize information.** Progress orbits, milestone arrays, chronology beams, and laboratory scale paths use arcs and collision nodes as layout infrastructure. Semantic stage colors remain fixed: cyan for the atomic/electromagnetic scale, coral for nuclear matter, amber for proton/strong structure, and violet for the quark–gluon field view.
