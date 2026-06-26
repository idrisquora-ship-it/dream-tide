# Dreamtide — Documentation Index

This folder contains the complete implementation plan for the Dreamtide interactive developer portfolio. **No application code should be written until these documents are reviewed and approved.**

## Documents

| Document | Purpose |
|----------|---------|
| [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) | Master plan: architecture, responsibilities, components, dependencies, implementation order, and completion checklist |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Deep-dive: system layers, data flow, state machines, performance strategy |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Visual language, tokens, motion primitives, accessibility |
| [AI_SYSTEM.md](./AI_SYSTEM.md) | Particle face pipeline, AI states, voice/text interaction, knowledge base |
| [PAGE_SPECS.md](./PAGE_SPECS.md) | Per-page section breakdown, interactions, and acceptance criteria |

## Asset Reference

| Asset | Location | Usage |
|-------|----------|-------|
| Face geometry source | `public/models/face.glb` | Vertex extraction only — never rendered as a mesh |

## Guiding Principles

1. **Immersion over information density** — every section tells a story.
2. **Everything moves** — nothing is static; motion is subtle and premium, never flashy.
3. **Performance is a feature** — target ~60 FPS with graceful degradation.
4. **Separation of concerns** — DOM UI, WebGL scenes, animation orchestration, and AI are isolated layers.
5. **Progressive enhancement** — core content and navigation work without WebGL or voice.

## Tech Stack (Confirmed)

Next.js 15 · React 19 · TypeScript · TailwindCSS · Three.js · React Three Fiber · Drei · GSAP · Framer Motion · Lenis · React Query · ElevenLabs · Web Speech API · Vercel
