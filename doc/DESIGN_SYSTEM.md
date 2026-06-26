# Dreamtide — Design System & Motion Language

## 1. Brand Identity

**Dreamtide** is a full-stack developer brand positioned at the intersection of artificial intelligence and immersive digital craft. The aesthetic is **cyberpunk-minimal**: deep darkness, precise light, intelligence made visible through motion — never clutter, never flash.

### Voice & Tone (UI Copy)

- Confident, warm, intelligent
- Short sentences; no jargon unless technical context warrants it
- AI persona: guide, not servant — "I'm your AI guide" not "How can I help you today?"

---

## 2. Color Tokens

Defined in `tailwind.config.ts` and CSS variables in `globals.css`.

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-void` | `#030308` | Primary background |
| `--color-void-elevated` | `#0a0a12` | Cards, panels |
| `--color-blue` | `#3b82f6` | Primary accent, links |
| `--color-purple` | `#8b5cf6` | Secondary accent, gradients |
| `--color-cyan` | `#22d3ee` | Highlights, particle glow |
| `--color-glass` | `rgba(255,255,255,0.04)` | Glass fill |
| `--color-glass-border` | `rgba(255,255,255,0.08)` | Glass stroke |
| `--color-text-primary` | `#f0f0f5` | Headings, body |
| `--color-text-muted` | `#8888a0` | Secondary text |
| `--color-glow-blue` | `rgba(59,130,246,0.4)` | Box-shadow glow |
| `--color-glow-cyan` | `rgba(34,211,238,0.3)` | Particle / icon glow |

### Gradients

- **Nebula**: `linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #22d3ee 100%)` — used sparingly on CTAs and hero accents
- **Depth**: `radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.15) 0%, transparent 70%)` — section atmosphere

---

## 3. Typography

| Role | Font | Weight | Size (desktop) |
|------|------|--------|----------------|
| Display | `Syne` or `Clash Display` | 700–800 | 72–120px (hero) |
| Heading | `Syne` | 600–700 | 32–48px |
| Body | `Inter` or `DM Sans` | 400–500 | 16–18px |
| Mono | `JetBrains Mono` | 400 | 14px (code, labels) |

- Large typography is a primary design element.
- Letter-spacing: `-0.02em` on display, `0` on body.
- Line-height: `1.1` display, `1.6` body.

---

## 4. Spacing & Layout

- Base unit: `4px`
- Section vertical padding: `120px` desktop / `80px` mobile
- Max content width: `1280px`
- Grid: 12-column with `24px` gutter
- Card border-radius: `16px` (large), `12px` (medium), `8px` (small)

---

## 5. Glassmorphism Recipe

```css
.glass {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow:
    0 0 40px rgba(59, 130, 246, 0.06),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
}
```

---

## 6. Component Primitives (`components/ui`)

| Component | Variants | Motion |
|-----------|----------|--------|
| `Button` | primary, ghost, outline, magnetic | scale, glow, ripple, border trace |
| `Card` | default, interactive, project | lift, tilt (vanilla-tilt or r3f), glow |
| `Input` / `Textarea` | default | border glow on focus, label float |
| `Badge` | tech, status | subtle pulse |
| `SectionHeading` | display, sub | word/char stagger on reveal |
| `GlassPanel` | chat, modal | blur reveal, slide |
| `NavLink` | — | underline draw, active glow |
| `IconButton` | — | magnetic, rotate on hover |
| `ParticleBurst` | — | canvas/DOM burst on hover (services cards) |

---

## 7. Global Animation System

### 7.1 Timing & Easing

| Name | Value | Use |
|------|-------|-----|
| `--ease-out-expo` | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances |
| `--ease-in-out-smooth` | `cubic-bezier(0.45, 0, 0.55, 1)` | Loops, ambient |
| `--duration-fast` | `200ms` | Micro-interactions |
| `--duration-normal` | `400ms` | UI transitions |
| `--duration-slow` | `800ms` | Section reveals |
| `--duration-cinematic` | `1200–2000ms` | Hero, page transitions |

**Rule:** Nothing transitions instantly. Minimum perceived duration: `150ms`.

### 7.2 Motion Primitives (`components/motion`)

| Primitive | Behavior |
|-----------|----------|
| `<Reveal>` | Fade + slide + optional blur on scroll enter |
| `<StaggerText>` | Character or word stagger |
| `<Typewriter>` | Typed text with cursor |
| `<SplitReveal>` | Split lines animate from mask |
| `<Magnetic>` | Cursor-attracted hover (buttons) |
| `<TiltCard>` | Perspective tilt on mouse position |
| `<ParallaxLayer>` | Depth-based scroll offset |
| `<PageTransition>` | Cinematic route change (blur + scale) |
| `<Float>` | Continuous gentle Y oscillation |
| `<GlowPulse>` | Box-shadow breathing loop |

### 7.3 Per-Element Motion Catalog

#### Buttons
- Magnetic hover (strength: 0.3)
- Scale `1 → 1.03` on hover, `0.98` on press
- Glow intensifies on hover
- Ripple on click (expanding circle, 600ms)
- Border gradient trace on primary variant

#### Cards
- Lift: `translateY(-8px)` + shadow deepen
- Tilt: max `8deg` perspective
- Border tracing animation on hover (conic gradient mask)
- Reflection: pseudo-element gradient sweep

#### Sections
- Fade + `translateY(40px)` → `0`
- Blur reveal: `filter: blur(12px)` → `0`
- Scale reveal: `scale(0.95)` → `1`
- Parallax: background at `0.5x`, foreground at `1.2x` scroll speed

#### Text
- Hero: character stagger, 30ms delay
- Section titles: word reveal
- Descriptions: fade up with 200ms delay after title

#### Icons
- Continuous float: `sin(time) * 4px`
- Slow rotate: `±3deg` over 6s
- Glow pulse on active/hover

#### Navigation
- Smooth underline width animation
- Active state: cyan glow dot + text brightening
- Nav bar: `backdrop-blur` increases on scroll

#### Page Transitions
- Out: fade + slight scale down + blur
- In: fade + scale up from `0.98`
- Duration: `600ms`; never hard cut

---

## 8. Living Background System

Every page includes a `LivingBackground` variant. All backgrounds share:

- Slow movement (period: 20–60s loops)
- Low opacity (never compete with content)
- Mouse-subtle reactivity where noted
- Paused or simplified when `prefers-reduced-motion`

| Variant | Pages | Elements |
|---------|-------|----------|
| `ParticleField` | Home hero, Contact | Floating particles, mouse reactive |
| `EnergyWaves` | Home hero | Horizontal sine waves, cyan/purple |
| `Starfield` | Home hero, Projects CTA | Parallax stars, twinkle |
| `AnimatedGrid` | About, Services | Perspective grid, slow drift |
| `NebulaFog` | About hero | Volumetric-style shader fog |
| `Galaxy` | Home final CTA | Spiral particles, floating lights |
| `NoiseDistortion` | Global overlay (subtle) | Film grain, chromatic whisper |

Implementation: R3F shader plane or CSS canvas fallback for low tier.

---

## 9. Accessibility

| Requirement | Implementation |
|-------------|----------------|
| Reduced motion | `prefers-reduced-motion` disables parallax, formation anim, reduces particles |
| Keyboard nav | All interactive elements focusable; visible focus ring (cyan) |
| Screen readers | Semantic HTML; `aria-live` on chat responses |
| Color contrast | Text ≥ 4.5:1 on void background |
| No seizure triggers | No rapid flashing; pulse frequencies < 3Hz |
| Voice alternative | Text input always available alongside voice |
| WebGL fallback | Static gradient + CSS particles when WebGL unavailable |

---

## 10. Responsive Breakpoints

| Name | Width | Notes |
|------|-------|-------|
| `sm` | 640px | Stack cards |
| `md` | 768px | Nav → mobile drawer |
| `lg` | 1024px | Full layouts |
| `xl` | 1280px | Max content width |
| `2xl` | 1536px | Enhanced particle counts |

Mobile: face formation simplified; chat panel full-screen sheet; 3D tech icons → 2D floating icons.
