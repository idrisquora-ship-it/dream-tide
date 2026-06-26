# Dreamtide — System Architecture

## 1. High-Level Overview

Dreamtide is a **multi-layer immersive web experience** built on Next.js 15. The application separates concerns into five cooperating layers, each with a single responsibility.

```
┌─────────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER (DOM)                     │
│  TailwindCSS · Framer Motion · Glass UI · Typography · Forms    │
├─────────────────────────────────────────────────────────────────┤
│                   ANIMATION ORCHESTRATION LAYER                  │
│  GSAP ScrollTrigger · Framer Motion · Lenis · Page Transitions  │
├─────────────────────────────────────────────────────────────────┤
│                      WEBGL / 3D LAYER (R3F)                      │
│  Three.js · R3F Canvas · Drei · Custom Shaders · Particles      │
├─────────────────────────────────────────────────────────────────┤
│                        APPLICATION LAYER                         │
│  React 19 · React Query · Zustand · Route Layouts · Content     │
├─────────────────────────────────────────────────────────────────┤
│                          AI / VOICE LAYER                        │
│  ElevenLabs TTS · Web Speech API STT · Knowledge RAG · States   │
└─────────────────────────────────────────────────────────────────┘
```

Visitors experience a **living digital universe**: a persistent animated background, scroll-driven cinematic sections, and an AI guide whose face is composed entirely of GPU-rendered particles derived from `face.glb` geometry.

---

## 2. Directory Structure

```
dream-tide/
├── app/                          # Next.js 15 App Router
│   ├── layout.tsx                # Root layout: fonts, providers, global canvas shell
│   ├── page.tsx                  # Home (6 sections)
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── services/page.tsx
│   ├── contact/page.tsx
│   ├── api/
│   │   ├── ai/chat/route.ts      # AI response generation
│   │   └── ai/tts/route.ts       # ElevenLabs proxy (keeps API key server-side)
│   └── globals.css
│
├── components/
│   ├── layout/                   # Nav, footer, page shell, transition wrapper
│   ├── ui/                       # Design system primitives (Button, Card, Input…)
│   ├── motion/                   # Reusable animation wrappers (Reveal, Stagger, Magnetic)
│   ├── background/               # Living background variants per page/section
│   ├── three/                    # R3F scene graph
│   │   ├── canvas/               # Canvas providers, performance monitor
│   │   ├── particles/            # Hero particles, face particles, bursts
│   │   ├── face/                 # Face formation, state shaders, idle behaviors
│   │   ├── tech-universe/        # Floating 3D tech icons
│   │   ├── projects/             # 3D project showcase objects
│   │   └── shaders/              # GLSL source (imported as strings)
│   ├── sections/                 # Page section compositions
│   │   ├── home/
│   │   ├── about/
│   │   ├── projects/
│   │   ├── services/
│   │   └── contact/
│   └── ai/                       # Chat panel, voice input, activation sequence
│
├── content/                      # Static portfolio knowledge (JSON/MDX)
│   ├── biography.json
│   ├── skills.json
│   ├── projects.json
│   ├── experience.json
│   ├── services.json
│   └── system-prompt.md          # AI persona + grounding instructions
│
├── hooks/                        # useLenis, useMagnetic, useMediaQuery, useAI, useSpeech
├── lib/                          # Utilities: cn, gsap, face-geometry, audio analyser
├── stores/                       # Zustand: aiStore, sceneStore, uiStore, perfStore
├── types/                        # Shared TypeScript interfaces
├── public/                       # Compressed textures, audio, icon models
├── face.glb                      # Source geometry (vertex extraction only)
└── doc/                          # This documentation
```

---

## 3. Layer Responsibilities

### 3.1 Presentation Layer (DOM)

| Responsibility | Owner |
|----------------|-------|
| Typography, spacing, color tokens | `components/ui`, Tailwind config |
| Glassmorphism cards, forms, navigation | `components/ui`, `components/layout` |
| Section content markup | `components/sections/*` |
| Accessibility (focus, ARIA, reduced motion) | All DOM components |

**Rule:** DOM handles all readable content and interactive controls. WebGL never renders text the user must read.

### 3.2 Animation Orchestration Layer

| Responsibility | Owner |
|----------------|-------|
| Smooth scroll (Lenis) | `hooks/useLenis`, root layout |
| Scroll-triggered reveals | GSAP ScrollTrigger + `components/motion` |
| Micro-interactions (hover, tap) | Framer Motion on UI primitives |
| Page transitions | `components/layout/PageTransition` |
| Section parallax coordination | GSAP + shared `scrollProgress` ref |

**Rule:** GSAP owns scroll-linked timelines; Framer Motion owns component mount/hover states. Avoid double-driving the same property.

### 3.3 WebGL / 3D Layer

| Responsibility | Owner |
|----------------|-------|
| Persistent living background | `components/background`, `components/three/canvas` |
| Hero particle field + mouse reactivity | `components/three/particles/HeroParticles` |
| Particle face (formation + states) | `components/three/face/*` |
| Tech icon constellation | `components/three/tech-universe/*` |
| Project 3D previews | `components/three/projects/*` |
| Performance tiering | `stores/perfStore`, Drei `<PerformanceMonitor>` |

**Rule:** One primary R3F `<Canvas>` per viewport region. Hero face shares the hero canvas; backgrounds may use a separate fixed canvas behind content.

### 3.4 Application Layer

| Responsibility | Owner |
|----------------|-------|
| Routing & layouts | `app/*` |
| Content fetching & caching | React Query + static `content/*` imports |
| Global providers | `app/providers.tsx` |
| SEO metadata | `app/layout.tsx`, per-page `generateMetadata` |
| Environment config | `.env.local` (ElevenLabs key, etc.) |

### 3.5 AI / Voice Layer

| Responsibility | Owner |
|----------------|-------|
| Activation sequence orchestration | `stores/aiStore` + GSAP timeline |
| Chat UI (text in / text out) | `components/ai/ChatPanel` |
| Speech-to-text | Web Speech API (`hooks/useSpeechRecognition`) |
| Text-to-speech | ElevenLabs via `/api/ai/tts` |
| Face state sync | `aiStore` → face particle uniforms |
| Knowledge grounding | `content/*` + system prompt |

---

## 4. Core Data Flows

### 4.1 AI Activation Flow

```
User clicks "Ask Dreamtide AI"
        │
        ▼
aiStore.setPhase('gathering')
        │
        ├──► HeroParticles: particles lerp toward face anchor positions
        │
        ▼
aiStore.setPhase('forming')
        │
        ├──► FaceParticleSystem: reveal face vertices from sampled GLB
        ├──► Shader uniforms: formation progress 0 → 1
        │
        ▼
aiStore.setPhase('awakened')
        │
        ├──► Eyes illuminate (emissive uniform pulse)
        ├──► Energy pulse (post-processing or particle burst)
        ├──► Head rotation toward camera
        ├──► TTS plays welcome script (3 lines)
        └──► Chat panel slides in; input enabled
```

### 4.2 Conversation Flow

```
User input (text OR voice)
        │
        ▼
aiStore.setState('listening')
        ├──► Face: eyes focus, particles tighten
        │
        ▼
POST /api/ai/chat { message, history }
        ├──► Server loads content/* context
        ├──► Returns { text, intent }
        │
        ▼
aiStore.setState('thinking')
        ├──► Face: orbit particles, energy waves, brightness flicker
        │
        ▼
POST /api/ai/tts { text }
        ├──► Returns audio stream / URL
        │
        ▼
aiStore.setState('speaking')
        ├──► Play audio + run AnalyserNode
        ├──► Face: mouth-region scale pulse from audio amplitude
        ├──► Display text in chat panel (typewriter reveal)
        │
        ▼
aiStore.setState('idle')
        └──► Face: breathing, drift, blink loop resumes
```

### 4.3 Scroll Experience Flow

```
Lenis smooth scroll
        │
        ▼
ScrollTrigger (GSAP) per section
        ├──► DOM: fade, slide, blur, stagger text
        ├──► R3F: parallax depth, uniform updates
        └──► Section snap (optional, home hero ↔ digital identity)
        │
        ▼
perfStore checks FPS
        └──► Reduce particle count / disable post-processing if needed
```

---

## 5. Particle Face Pipeline

The face is **never** displayed as a traditional mesh. `face.glb` is a one-time geometry source.

### 5.1 Geometry Extraction (build-time or first load)

1. Load GLB with `GLTFLoader` (client, lazy).
2. Traverse mesh; merge vertex positions into `Float32Array`.
3. Optionally subsample vertices (target: 8k–25k particles based on perf tier).
4. Precompute:
   - **Region masks** (eyes, mouth/jaw, forehead, cheeks) via UV bounds or manual vertex groups.
   - **Rest positions** and **formation scatter positions** (random sphere offset).
   - **Neighbor indices** (k-nearest or grid) for energy flow effects.

### 5.2 Rendering

- `BufferGeometry` with attributes: `position`, `aRestPosition`, `aScatterPosition`, `aRegion`, `aRandom`.
- `InstancedMesh` or custom `Points` with vertex shader displacement.
- Fragment shader: soft circular point, additive blending, depth fade, region-based color/intensity.

### 5.3 Face State Machine

| State | Visual Behavior | Audio Sync |
|-------|-----------------|------------|
| `dormant` | No face; hero particles only | — |
| `gathering` | Particles migrate to face volume | — |
| `forming` | Formation progress 0→1 | — |
| `idle` | Breathing scale, drift, blink, sway | — |
| `listening` | Eye focus, head lean, particle tighten | — |
| `thinking` | Orbit subset, wave propagation, flicker | — |
| `speaking` | Mouth region pulse, jaw shift, vibrate | `AnalyserNode` amplitude |
| `awakened` | Post-formation idle before first speech | Welcome TTS |

Uniforms updated per frame in `useFrame`; state transitions triggered by `aiStore`.

---

## 6. Performance Architecture

### 6.1 Target

~60 FPS on mid-range hardware (e.g., M1 / RTX 3060 laptop, 1080p).

### 6.2 Strategies

| Technique | Application |
|-----------|-------------|
| Code splitting | Dynamic `import()` for R3F scenes, GSAP plugins, AI panel |
| Lazy GLB load | Face geometry only after "Ask Dreamtide AI" or idle prefetch |
| Instancing | All particles via GPU instancing |
| LOD / tiers | `perfStore.tier`: high / medium / low |
| `dpr` scaling | `[1, 2]` capped by tier; auto-reduce on sustained low FPS |
| RAF budget | Single `useFrame` coordinator per canvas |
| Asset compression | Draco for GLBs, WebP/AVIF textures, compressed audio |
| `will-change` sparingly | Only during active transitions |
| `prefers-reduced-motion` | Disable parallax, reduce particles 80%, skip formation animation |

### 6.3 Graceful Degradation Matrix

| Tier | Particles | Post-FX | 3D Icons | Face Detail |
|------|-----------|---------|----------|-------------|
| High | 100% | Bloom (subtle) | All | Full vertex count |
| Medium | 60% | None | Reduced | 60% vertices |
| Low | 30% | None | CSS fallbacks | 30% vertices, static glow SVG |

---

## 7. Security & API Design

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/ai/chat` | POST | Generate grounded responses from content + user message |
| `/api/ai/tts` | POST | Proxy ElevenLabs; stream audio; rate limit |

- API keys live server-side only.
- Input sanitization and max token limits on chat.
- No PII stored; conversation history session-only (in-memory / sessionStorage).

---

## 8. Deployment (Vercel)

- Next.js 15 standalone output.
- Edge-compatible routes where possible; TTS streaming via Node runtime.
- Environment variables: `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_ID`.
- Preview deployments per branch.
- Analytics: Vercel Speed Insights + optional Web Vitals logging.

---

## 9. Testing Strategy

| Type | Scope |
|------|-------|
| Unit | Geometry sampling, state machine transitions, content parsers |
| Integration | API routes, AI store + face state sync |
| Visual | Chromatic or manual QA checklist per section |
| Performance | FPS sampling script, Lighthouse CI thresholds |
| A11y | axe-core on DOM pages; keyboard nav for chat |

---

## 10. Key Architectural Decisions (ADRs Summary)

| Decision | Rationale |
|----------|-----------|
| Zustand over Context for AI/scene state | Frequent per-frame reads; minimal re-renders |
| Single hero canvas | Avoids WebGL context limits on mobile |
| GSAP + Framer Motion coexist | GSAP excels at scroll timelines; Framer at React lifecycle |
| Static JSON content + prompt grounding | Predictable AI answers; no CMS complexity for v1 |
| Server-side TTS proxy | Protects API keys; enables caching |
| Vertex-sampled particles vs texture face | Matches creative brief; avoids uncanny realism |
