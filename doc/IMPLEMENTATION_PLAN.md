# Dreamtide — Master Implementation Plan

> **Status:** Planning complete — development may begin after review.  
> **Brand:** Dreamtide · **Role:** Full Stack Developer · **Theme:** AI · Digital Universe · Cyberpunk · Minimal · Premium

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Architecture](#2-architecture)
3. [Responsibilities](#3-responsibilities)
4. [Components](#4-components)
5. [Dependencies](#5-dependencies)
6. [Implementation Order](#6-implementation-order)
7. [Completion Checklist](#7-completion-checklist)
8. [Related Documents](#8-related-documents)

---

## 1. Executive Summary

Dreamtide is an immersive developer portfolio that feels like entering an intelligent digital universe. The centerpiece is an AI guide whose face materializes from thousands of GPU-rendered particles sampled from `face.glb` geometry — never shown as a realistic human mesh.

The site spans five routes (Home, About, Projects, Services, Contact), each with living animated backgrounds, cinematic scroll experiences, and a unified design system where **every object animates**.

**Success criteria:**
- Visitors remember the *experience*, not just the résumé
- ~60 FPS on capable hardware with tiered fallbacks
- AI guide answers portfolio questions via voice and text
- Maintainable, typed, code-split architecture on Next.js 15

---

## 2. Architecture

### 2.1 System Layers

| Layer | Technologies | Responsibility |
|-------|--------------|----------------|
| Presentation | React 19, TailwindCSS, Framer Motion | DOM UI, typography, forms, glass panels |
| Animation | GSAP, ScrollTrigger, Lenis | Scroll choreography, parallax, page transitions |
| WebGL | Three.js, R3F, Drei, GLSL | Particles, face, 3D icons, backgrounds |
| Application | Next.js 15 App Router, React Query, Zustand | Routing, data, client state |
| AI / Voice | Web Speech API, ElevenLabs, API routes | Conversation, TTS, face state sync |

### 2.2 Canvas Strategy

```
┌──────────────────────────────────────────┐
│  Fixed Background Canvas (z-0)           │  LivingBackground per page
├──────────────────────────────────────────┤
│  DOM Content (z-10)                      │  Sections, text, cards
├──────────────────────────────────────────┤
│  Hero Canvas (z-5, home only)            │  Particles + Face
├──────────────────────────────────────────┤
│  AI Chat Panel (z-50, portal)            │  Glass UI overlay
└──────────────────────────────────────────┘
```

### 2.3 State Ownership

| Store | Scope | Key State |
|-------|-------|-----------|
| `aiStore` | Global | phase, conversation state, messages, audioLevel |
| `sceneStore` | Global | mouse position, scroll progress, active section |
| `uiStore` | Global | nav open, modal open, active project |
| `perfStore` | Global | FPS tier, particle multiplier, dpr cap |

### 2.4 Data Flow Summary

1. **Static content** (`content/*.json`) → React Query → sections + AI knowledge
2. **User message** → `/api/ai/chat` → response text → `/api/ai/tts` → audio + face `speaking` state
3. **Scroll position** → Lenis → GSAP ScrollTrigger → section animations + parallax uniforms

Full details: [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 3. Responsibilities

### 3.1 By Module

| Module | Owner Responsibility |
|--------|---------------------|
| `app/` | Routes, layouts, metadata, API endpoints |
| `components/ui/` | Design system primitives; all hover/motion behaviors |
| `components/motion/` | Reusable animation wrappers |
| `components/layout/` | Nav, footer, providers, page shell |
| `components/background/` | Per-page living backgrounds |
| `components/three/` | All WebGL: particles, face, icons, shaders |
| `components/sections/` | Page-specific section compositions |
| `components/ai/` | Chat panel, voice controls, activation UI |
| `content/` | Portfolio data + AI system prompt |
| `hooks/` | Lenis, speech, magnetic, media queries |
| `lib/` | Geometry processing, GSAP helpers, audio utils |
| `stores/` | Zustand global state |
| `types/` | Shared TypeScript interfaces |

### 3.2 By Concern

| Concern | Primary Owner | Secondary |
|---------|---------------|-----------|
| Visual design tokens | `tailwind.config.ts`, `globals.css` | DESIGN_SYSTEM.md |
| Scroll experience | `hooks/useLenis`, GSAP | section components |
| Particle face | `components/three/face/*` | `aiStore` |
| AI conversation | `components/ai/*`, `app/api/ai/*` | content files |
| Performance tiering | `perfStore`, `PerformanceMonitor` | all 3D components |
| Accessibility | all DOM components | reduced-motion hooks |
| SEO | `app/layout.tsx`, page metadata | — |

### 3.3 Team Role Mapping (Solo Dev)

When working alone, follow this priority order per phase:

1. **Foundation** — scaffold, design tokens, layout
2. **Motion infrastructure** — Lenis, GSAP, motion primitives
3. **Background + particles** — living universe feel
4. **Face + AI** — signature experience
5. **Content sections** — all pages
6. **Polish + performance** — tiering, a11y, QA

---

## 4. Components

### 4.1 Layout Components

| Component | Path | Description |
|-----------|------|-------------|
| `RootLayout` | `app/layout.tsx` | Fonts, providers, global structure |
| `Providers` | `app/providers.tsx` | QueryClient, Lenis, Zustand hydrate |
| `Navigation` | `components/layout/Navigation.tsx` | Fixed nav, blur, active states |
| `MobileNav` | `components/layout/MobileNav.tsx` | Drawer navigation |
| `Footer` | `components/layout/Footer.tsx` | Minimal footer |
| `PageTransition` | `components/layout/PageTransition.tsx` | Route transition wrapper |
| `Section` | `components/layout/Section.tsx` | Standard section shell with id, padding |

### 4.2 UI Primitives

| Component | Path | Variants |
|-----------|------|----------|
| `Button` | `components/ui/Button.tsx` | primary, ghost, outline, magnetic |
| `Card` | `components/ui/Card.tsx` | default, interactive, project |
| `GlassPanel` | `components/ui/GlassPanel.tsx` | default, chat |
| `Input` | `components/ui/Input.tsx` | text, animated focus |
| `Textarea` | `components/ui/Textarea.tsx` | animated focus |
| `Badge` | `components/ui/Badge.tsx` | tech, status |
| `SectionHeading` | `components/ui/SectionHeading.tsx` | display, section |
| `IconButton` | `components/ui/IconButton.tsx` | mic, close, social |
| `Modal` | `components/ui/Modal.tsx` | project detail |
| `FilterChips` | `components/ui/FilterChips.tsx` | project filters |
| `StatCounter` | `components/ui/StatCounter.tsx` | animated numbers |
| `Timeline` | `components/ui/Timeline.tsx` | vertical/horizontal |
| `ParticleBurst` | `components/ui/ParticleBurst.tsx` | 2D canvas burst on hover |

### 4.3 Motion Components

| Component | Path | Purpose |
|-----------|------|---------|
| `Reveal` | `components/motion/Reveal.tsx` | Scroll enter animation |
| `StaggerText` | `components/motion/StaggerText.tsx` | Char/word stagger |
| `Typewriter` | `components/motion/Typewriter.tsx` | Typed text |
| `SplitReveal` | `components/motion/SplitReveal.tsx` | Line mask reveal |
| `Magnetic` | `components/motion/Magnetic.tsx` | Cursor attraction |
| `TiltCard` | `components/motion/TiltCard.tsx` | Perspective tilt |
| `ParallaxLayer` | `components/motion/ParallaxLayer.tsx` | Depth parallax |
| `Float` | `components/motion/Float.tsx` | Ambient float loop |
| `GlowPulse` | `components/motion/GlowPulse.tsx` | Breathing glow |
| `CountUp` | `components/motion/CountUp.tsx` | Number animation |

### 4.4 Background Components

| Component | Path | Used On |
|-----------|------|---------|
| `LivingBackground` | `components/background/LivingBackground.tsx` | All pages (router) |
| `ParticleField` | `components/background/ParticleField.tsx` | Home, Contact |
| `EnergyWaves` | `components/background/EnergyWaves.tsx` | Home hero |
| `Starfield` | `components/background/Starfield.tsx` | Home, Projects |
| `AnimatedGrid` | `components/background/AnimatedGrid.tsx` | About, Services |
| `NebulaFog` | `components/background/NebulaFog.tsx` | About |
| `Galaxy` | `components/background/Galaxy.tsx` | Home CTA |
| `NoiseOverlay` | `components/background/NoiseOverlay.tsx` | Global subtle grain |

### 4.5 Three.js / R3F Components

| Component | Path | Purpose |
|-----------|------|---------|
| `SceneCanvas` | `components/three/canvas/SceneCanvas.tsx` | R3F canvas wrapper, dpr, perf |
| `PerformanceManager` | `components/three/canvas/PerformanceManager.tsx` | FPS monitor, tier switching |
| `HeroParticles` | `components/three/particles/HeroParticles.tsx` | Hero particle field + mouse |
| `FaceParticleSystem` | `components/three/face/FaceParticleSystem.tsx` | Main face renderer |
| `FaceGeometryLoader` | `components/three/face/FaceGeometryLoader.tsx` | GLB → vertex buffer |
| `FaceStateController` | `components/three/face/FaceStateController.tsx` | Uniform updates per AI state |
| `ActivationSequence` | `components/three/face/ActivationSequence.tsx` | GSAP timeline for formation |
| `face.vert` / `face.frag` | `components/three/shaders/` | Face particle shaders |
| `particle.vert` / `particle.frag` | `components/three/shaders/` | Hero particle shaders |
| `TechIcon` | `components/three/tech-universe/TechIcon.tsx` | Single floating icon |
| `TechUniverse` | `components/three/tech-universe/TechUniverse.tsx` | Icon constellation |
| `ProjectPreview3D` | `components/three/projects/ProjectPreview3D.tsx` | Card 3D thumbnail |
| `WaveShader` | `components/three/shaders/WaveShader.tsx` | Energy wave plane |
| `GalaxyShader` | `components/three/shaders/GalaxyShader.tsx` | Galaxy CTA background |

### 4.6 AI Components

| Component | Path | Purpose |
|-----------|------|---------|
| `ChatPanel` | `components/ai/ChatPanel.tsx` | Main chat UI |
| `MessageBubble` | `components/ai/MessageBubble.tsx` | User/AI messages |
| `VoiceButton` | `components/ai/VoiceButton.tsx` | Mic toggle |
| `ChatInput` | `components/ai/ChatInput.tsx` | Text input + send |
| `ActivationButton` | `components/ai/ActivationButton.tsx` | "Ask Dreamtide AI" hero CTA |
| `AudioPlayer` | `components/ai/AudioPlayer.tsx` | TTS playback + analyser |

### 4.7 Home Section Components

| Component | Path |
|-----------|------|
| `HeroSection` | `components/sections/home/HeroSection.tsx` |
| `DigitalIdentitySection` | `components/sections/home/DigitalIdentitySection.tsx` |
| `TechUniverseSection` | `components/sections/home/TechUniverseSection.tsx` |
| `ProjectsSection` | `components/sections/home/ProjectsSection.tsx` |
| `ServicesSection` | `components/sections/home/ServicesSection.tsx` |
| `FinalCTASection` | `components/sections/home/FinalCTASection.tsx` |

### 4.8 About Section Components

| Component | Path |
|-----------|------|
| `AboutHeroSection` | `components/sections/about/AboutHeroSection.tsx` |
| `JourneySection` | `components/sections/about/JourneySection.tsx` |
| `AboutTimelineSection` | `components/sections/about/AboutTimelineSection.tsx` |
| `SkillsSection` | `components/sections/about/SkillsSection.tsx` |
| `PhilosophySection` | `components/sections/about/PhilosophySection.tsx` |

### 4.9 Projects Section Components

| Component | Path |
|-----------|------|
| `ProjectsHeroSection` | `components/sections/projects/ProjectsHeroSection.tsx` |
| `FeaturedProjectsSection` | `components/sections/projects/FeaturedProjectsSection.tsx` |
| `ProjectGridSection` | `components/sections/projects/ProjectGridSection.tsx` |
| `CaseStudiesSection` | `components/sections/projects/CaseStudiesSection.tsx` |
| `GitHubShowcaseSection` | `components/sections/projects/GitHubShowcaseSection.tsx` |
| `ProjectModal` | `components/sections/projects/ProjectModal.tsx` |

### 4.10 Services Section Components

| Component | Path |
|-----------|------|
| `ServicesHeroSection` | `components/sections/services/ServicesHeroSection.tsx` |
| `ServicesListSection` | `components/sections/services/ServicesListSection.tsx` |
| `WorkflowSection` | `components/sections/services/WorkflowSection.tsx` |
| `PricingCTASection` | `components/sections/services/PricingCTASection.tsx` |

### 4.11 Contact Section Components

| Component | Path |
|-----------|------|
| `ContactHeroSection` | `components/sections/contact/ContactHeroSection.tsx` |
| `ContactFormSection` | `components/sections/contact/ContactFormSection.tsx` |
| `SocialLinksSection` | `components/sections/contact/SocialLinksSection.tsx` |
| `ContactCTASection` | `components/sections/contact/ContactCTASection.tsx` |

### 4.12 Hooks

| Hook | Path | Purpose |
|------|------|---------|
| `useLenis` | `hooks/useLenis.ts` | Smooth scroll instance |
| `useMagnetic` | `hooks/useMagnetic.ts` | Magnetic hover logic |
| `useSpeechRecognition` | `hooks/useSpeechRecognition.ts` | Web Speech API |
| `useAudioAnalyser` | `hooks/useAudioAnalyser.ts` | TTS amplitude for face |
| `useMediaQuery` | `hooks/useMediaQuery.ts` | Breakpoints, reduced motion |
| `useMousePosition` | `hooks/useMousePosition.ts` | Normalized mouse for 3D |
| `useScrollProgress` | `hooks/useScrollProgress.ts` | Section scroll 0–1 |
| `usePerformanceTier` | `hooks/usePerformanceTier.ts` | FPS-based quality |

### 4.13 Lib Utilities

| Utility | Path | Purpose |
|---------|------|---------|
| `cn` | `lib/utils.ts` | clsx + tailwind-merge |
| `sampleFaceGeometry` | `lib/face-geometry.ts` | GLB vertex extraction |
| `tagVertexRegions` | `lib/face-regions.ts` | Eye/mouth region masks |
| `gsap` | `lib/gsap.ts` | GSAP + plugin registration |
| `intents` | `lib/ai/intents.ts` | Intent classification |
| `composeResponse` | `lib/ai/compose-response.ts` | Response builder |
| `audioManager` | `lib/audio-manager.ts` | TTS queue + analyser |

---

## 5. Dependencies

### 5.1 Production Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | ^15.x | Framework, App Router, API routes |
| `react` | ^19.x | UI library |
| `react-dom` | ^19.x | DOM renderer |
| `typescript` | ^5.x | Type safety |
| `tailwindcss` | ^4.x or ^3.4.x | Utility CSS |
| `three` | ^0.17x | WebGL engine |
| `@react-three/fiber` | ^8.x | React renderer for Three.js |
| `@react-three/drei` | ^9.x | R3F helpers (PerformanceMonitor, etc.) |
| `gsap` | ^3.x | Scroll animations, activation timeline |
| `framer-motion` | ^11.x | Component animations |
| `lenis` | ^1.x | Smooth scroll |
| `@tanstack/react-query` | ^5.x | Data fetching/caching |
| `zustand` | ^5.x | Client state |
| `clsx` | ^2.x | Class composition |
| `tailwind-merge` | ^2.x | Tailwind class merging |
| `@elevenlabs/elevenlabs-js` | latest | Server-side TTS (or raw fetch) |

### 5.2 Dev Dependencies

| Package | Purpose |
|---------|---------|
| `@types/react` | React types |
| `@types/three` | Three.js types |
| `eslint` | Linting |
| `eslint-config-next` | Next.js ESLint rules |
| `prettier` | Formatting |
| `prettier-plugin-tailwindcss` | Class sorting |
| `@tailwindcss/typography` | Prose styling (optional) |

### 5.3 Browser APIs (No Package)

| API | Purpose |
|-----|---------|
| Web Speech API | Speech-to-text |
| Web Audio API | AnalyserNode for speech sync |
| WebGL 2.0 | 3D rendering |

### 5.4 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `ELEVENLABS_API_KEY` | Yes | TTS API key (server only) |
| `ELEVENLABS_VOICE_ID` | Yes | Selected voice ID |
| `CONTACT_EMAIL_API_KEY` | Optional | Resend/SendGrid for contact form |

### 5.5 Asset Requirements

| Asset | Source | Notes |
|-------|--------|-------|
| `face.glb` | Provided (project root) | Vertex source only |
| Tech icon models | Create/source | Low-poly GLBs or SVG extrusion |
| Project previews | Placeholder → real | Images, GIFs, or mini GLBs |
| Fonts | Google Fonts | Syne, Inter, JetBrains Mono |
| Welcome TTS | Pre-generated at build | Cache 3 welcome lines |

### 5.6 Deployment

| Service | Purpose |
|---------|---------|
| Vercel | Hosting, preview deploys, analytics |
| GitHub | Source control |

---

## 6. Implementation Order

Development proceeds in **12 phases**. Complete each phase before moving to the next. Phases 7–10 can partially overlap only after Phase 6 is stable.

### Phase 0 — Documentation ✅

- [x] Architecture document
- [x] Design system document
- [x] AI system document
- [x] Page specifications
- [x] Master implementation plan (this document)

### Phase 1 — Project Scaffold (Days 1–2)

**Goal:** Runnable Next.js 15 app with tooling.

1. `npx create-next-app@latest` with TypeScript, Tailwind, App Router, ESLint
2. Install all production dependencies
3. Configure `tailwind.config.ts` with design tokens (see DESIGN_SYSTEM.md)
4. Set up `globals.css` with CSS variables, glass utilities, font imports
5. Create folder structure per ARCHITECTURE.md
6. Add `app/providers.tsx` (React Query, future Lenis)
7. Add `.env.example` with required variables
8. Configure `next.config.ts` (transpile three, optimize images)
9. Move `face.glb` → `public/models/face.glb`

**Exit criteria:** `npm run dev` serves a styled blank page with fonts and void background.

### Phase 2 — Layout & Design System (Days 3–5)

**Goal:** Navigation, footer, all UI primitives.

1. `Navigation` + `MobileNav` with animated active states
2. `Footer`
3. All `components/ui/*` primitives with motion behaviors
4. All `components/motion/*` wrappers
5. `PageTransition` wrapper
6. `Section` layout component

**Exit criteria:** Navigate between placeholder pages with cinematic transitions; buttons/cards demonstrate full motion catalog.

### Phase 3 — Scroll & Animation Infrastructure (Days 6–7)

**Goal:** Lenis + GSAP integration.

1. `useLenis` hook; sync with GSAP ScrollTrigger
2. `useScrollProgress`, `useMousePosition`
3. `Reveal`, `ParallaxLayer` scroll tests on placeholder sections
4. Reduced-motion handling

**Exit criteria:** Smooth scroll works; sections animate on enter; reduced motion respected.

### Phase 4 — Living Backgrounds (Days 8–10)

**Goal:** Every page has a moving background.

1. `SceneCanvas` + `PerformanceManager`
2. `LivingBackground` router component
3. Implement: `ParticleField`, `Starfield`, `EnergyWaves`, `AnimatedGrid`, `NebulaFog`, `Galaxy`, `NoiseOverlay`
4. `perfStore` with tier detection
5. CSS fallback for low tier / no WebGL

**Exit criteria:** Each route shows its designated background at 60fps (high tier).

### Phase 5 — Hero Particle System (Days 11–13)

**Goal:** Home hero particles with mouse reactivity.

1. `HeroParticles` with shader-based rendering
2. Mouse displacement uniform
3. `HeroSection` DOM content (typography, buttons)
4. Character stagger on "Dreamtide"
5. Magnetic CTA buttons

**Exit criteria:** Hero feels alive; no face visible; mouse affects particles.

### Phase 6 — Particle Face & Activation (Days 14–20) ⭐ Critical Path

**Goal:** Signature AI face experience.

1. `sampleFaceGeometry` — load GLB, extract vertices, region tag
2. Face shaders (formation, idle behaviors)
3. `FaceParticleSystem` + `FaceStateController`
4. `HeroParticles` → face gathering transition
5. `ActivationSequence` GSAP timeline
6. `aiStore` phase state machine
7. `ActivationButton` wired to sequence
8. Eye illuminate, energy pulse, head turn
9. Idle loop: breathe, blink, drift, sway, energy flow

**Exit criteria:** Full activation plays on button click; face is particle-only; idle animation feels alive.

### Phase 7 — AI Conversation System (Days 21–25)

**Goal:** Text + voice chat with spoken responses.

1. Populate `content/*.json` with portfolio data
2. `content/system-prompt.md`
3. `/api/ai/chat` with intent matching
4. `/api/ai/tts` ElevenLabs proxy
5. Pre-cache welcome audio
6. `ChatPanel`, `MessageBubble`, `ChatInput`, `VoiceButton`
7. `useSpeechRecognition`
8. `AudioPlayer` + `useAudioAnalyser`
9. Face states: listening, thinking, speaking
10. Welcome script auto-play after activation

**Exit criteria:** Full conversation loop works; face syncs with states; welcome script plays.

### Phase 8 — Home Page Remaining Sections (Days 26–30)

**Goal:** Complete home page.

1. `DigitalIdentitySection` — timeline, stats, experience cards
2. `TechUniverseSection` — floating 3D icons
3. `ProjectsSection` — 3D previews, filter, modal
4. `ServicesSection` — particle burst cards
5. `FinalCTASection` — galaxy background

**Exit criteria:** All 6 home sections complete per PAGE_SPECS.md.

### Phase 9 — Secondary Pages (Days 31–38)

**Goal:** About, Projects, Services, Contact.

1. About — 5 sections with heavy scroll animations
2. Projects — 5 sections + `ProjectModal`
3. Services — workflow pinned scroll animation
4. Contact — animated form, social links, cursor-reactive particles

**Exit criteria:** All routes complete; AI chat panel persists globally.

### Phase 10 — Content & Data (Days 39–40)

**Goal:** Real portfolio content.

1. Finalize all `content/*.json` with real data
2. Project images and previews
3. GitHub links and social URLs
4. Contact form backend (Resend or similar)

**Exit criteria:** No placeholder lorem ipsum; all links work.

### Phase 11 — Performance & Accessibility (Days 41–44)

**Goal:** 60fps target with graceful degradation.

1. Code splitting audit (dynamic imports for R3F, AI panel)
2. Particle count tiering
3. `dpr` auto-scaling
4. Asset compression (Draco, WebP)
5. Lighthouse performance pass
6. axe accessibility audit
7. Keyboard navigation for chat and modals
8. `prefers-reduced-motion` full pass

**Exit criteria:** Lighthouse Performance ≥ 85; a11y issues resolved; low-tier fallback works.

### Phase 12 — Polish & Deploy (Days 45–48)

**Goal:** Production-ready on Vercel.

1. Cross-browser QA (Chrome, Firefox, Safari, mobile)
2. Fine-tune animation timings
3. SEO metadata all routes
4. `robots.txt`, `sitemap.xml`
5. Vercel deployment + env vars
6. Speed Insights enabled
7. Final QA against completion checklist

**Exit criteria:** Production URL live; checklist 100% complete.

---

## 7. Completion Checklist

### 7.1 Foundation

- [ ] Next.js 15 + React 19 + TypeScript scaffolded
- [ ] Tailwind configured with Dreamtide tokens
- [ ] Folder structure matches architecture
- [ ] ESLint + Prettier configured
- [ ] Environment variables documented

### 7.2 Design System

- [ ] Dark void theme applied globally
- [ ] Glassmorphism components working
- [ ] Typography scale (display, heading, body, mono)
- [ ] All button motion behaviors (magnetic, glow, ripple, border trace)
- [ ] All card motion behaviors (lift, tilt, glow, border trace)
- [ ] Navigation animated active state + blur on scroll
- [ ] Page transitions cinematic (never instant)

### 7.3 Animation System

- [ ] Lenis smooth scroll active
- [ ] GSAP ScrollTrigger on all sections
- [ ] Text: stagger, word reveal, typewriter, split
- [ ] Icons: float, rotate, glow, pulse
- [ ] Sections: fade, slide, blur, scale, parallax
- [ ] `prefers-reduced-motion` honored everywhere

### 7.4 Backgrounds

- [ ] Living background on every page
- [ ] Home: particles + energy waves + stars
- [ ] Contact: cursor-reactive particles
- [ ] Home CTA: galaxy
- [ ] Low-tier CSS fallbacks

### 7.5 Particle Face (Hero)

- [ ] No face visible initially
- [ ] `face.glb` used for geometry only — mesh never displayed
- [ ] Vertices converted to GPU particles with shaders
- [ ] "Ask Dreamtide AI" triggers gather → form sequence
- [ ] Eyes illuminate + energy pulse + head turn
- [ ] Idle: breathing, drift, blink, sway, energy flow
- [ ] Listening: eye focus, head lean, particle tighten
- [ ] Thinking: orbit, waves, brightness flicker
- [ ] Speaking: mouth-region pulse (no realistic lips), jaw shift, audio sync
- [ ] Face feels intelligent, not robotic

### 7.6 AI System

- [ ] Welcome script plays after formation (3 lines)
- [ ] Text input works
- [ ] Voice input works (Web Speech API)
- [ ] All responses spoken (ElevenLabs) AND shown as text
- [ ] Chat panel: glassmorphism, smooth animations
- [ ] Answers: biography, skills, projects, experience, services, tech, education, workflow, contact
- [ ] API keys server-side only
- [ ] Chat persists across page navigation

### 7.7 Home Page (6 Sections)

- [ ] Section 1: Hero
- [ ] Section 2: Digital Identity (timeline, stats, experience cards)
- [ ] Section 3: Tech Universe (floating 3D icons)
- [ ] Section 4: Projects (3D showcase, filter, modal)
- [ ] Section 5: Services (particle burst, animated borders)
- [ ] Section 6: Final CTA (galaxy, cinematic ending)

### 7.8 About Page (5 Sections)

- [ ] Hero
- [ ] Journey
- [ ] Timeline
- [ ] Skills
- [ ] Philosophy & Achievements

### 7.9 Projects Page (5 Sections)

- [ ] Hero
- [ ] Featured Projects
- [ ] Project Grid (tilt, glow, animated preview)
- [ ] Case Studies
- [ ] GitHub Showcase
- [ ] Project modal (smooth, accessible)

### 7.10 Services Page (4 Sections)

- [ ] Hero
- [ ] Services cards
- [ ] Development Process workflow animation (5 steps)
- [ ] Pricing / CTA

### 7.11 Contact Page (4 Sections)

- [ ] Hero
- [ ] Contact form (animated inputs, glowing submit)
- [ ] Social links
- [ ] Final CTA

### 7.12 Performance

- [ ] ~60 FPS on capable hardware
- [ ] Lazy-loaded models and heavy components
- [ ] Code splitting verified
- [ ] Assets compressed
- [ ] Particle optimization with tier system
- [ ] Graceful fallback for low-powered devices

### 7.13 Accessibility & Quality

- [ ] Keyboard navigation complete
- [ ] Focus indicators visible
- [ ] Screen reader compatible chat
- [ ] Color contrast passes WCAG AA
- [ ] Cross-browser tested
- [ ] Mobile responsive all pages
- [ ] No console errors in production
- [ ] SEO metadata all routes

### 7.14 Deployment

- [ ] Vercel production deployment
- [ ] Environment variables configured
- [ ] Domain connected (if applicable)
- [ ] Speed Insights / analytics active

---

## 8. Related Documents

| Document | Description |
|----------|-------------|
| [README.md](./README.md) | Documentation index |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System layers, data flows, performance, security |
| [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) | Colors, typography, motion catalog, backgrounds |
| [AI_SYSTEM.md](./AI_SYSTEM.md) | Face pipeline, AI states, voice/text, knowledge base |
| [PAGE_SPECS.md](./PAGE_SPECS.md) | Per-page sections and acceptance criteria |

---

## Appendix A — Risk Register

| Risk | Impact | Mitigation |
|------|--------|------------|
| Face GLB too dense for mobile | High | Vertex subsampling; perf tiers |
| ElevenLabs latency | Medium | Pre-cache welcome; sentence-chunk TTS |
| Web Speech API browser support | Medium | Text-only fallback; hide mic on unsupported |
| GSAP + R3F scroll jank | Medium | Single RAF loop; Lenis integration |
| Scope creep | High | Strict phase gates; PAGE_SPECS acceptance criteria |

## Appendix B — Estimated Timeline

| Phase | Duration | Cumulative |
|-------|----------|------------|
| 0 Documentation | 1 day | Day 1 |
| 1 Scaffold | 2 days | Day 3 |
| 2 Design System | 3 days | Day 6 |
| 3 Scroll Infra | 2 days | Day 8 |
| 4 Backgrounds | 3 days | Day 11 |
| 5 Hero Particles | 3 days | Day 14 |
| 6 Particle Face | 7 days | Day 21 |
| 7 AI System | 5 days | Day 26 |
| 8 Home Sections | 5 days | Day 31 |
| 9 Secondary Pages | 8 days | Day 39 |
| 10 Content | 2 days | Day 41 |
| 11 Perf & A11y | 4 days | Day 45 |
| 12 Deploy | 4 days | Day 49 |

**Total estimated:** ~7 weeks full-time solo development.

---

*Document version: 1.0 · Created: June 26, 2026 · Dreamtide Implementation Plan*
