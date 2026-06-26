# Dreamtide — Page Specifications

Per-page section breakdown with content, interactions, 3D elements, and acceptance criteria.

---

## Global (All Pages)

| Element | Specification |
|---------|---------------|
| Navigation | Fixed top, blur on scroll, animated active link, mobile drawer |
| Living background | Page-specific variant (see DESIGN_SYSTEM.md) |
| Footer | Minimal: logo, social icons, copyright |
| Scroll | Lenis smooth scroll; `ScrollTrigger` refresh on route change |
| Page transition | Cinematic blur + scale via `PageTransition` wrapper |
| SEO | Unique `title` and `description` per route |

---

## Home (`/`)

Six sections. Primary showcase page.

### Section 1 — Hero

**Content:**
- Display: "Dreamtide"
- Subtitle: "Full Stack Developer"
- Description: 1–2 sentences on AI-driven full-stack craft
- CTA buttons: **Explore Projects** (→ `/projects`), **Ask Dreamtide AI** (activation)

**Background / 3D:**
- `HeroParticles`: 3k–8k particles (tier-based)
- `EnergyWaves` shader layer
- `Starfield` parallax
- Mouse-reactive particle displacement (subtle, max 30px influence radius)

**Interactions:**
- Magnetic glow buttons
- Character stagger on "Dreamtide" title
- "Explore Projects" → smooth scroll to Projects section OR navigate to `/projects`
- "Ask Dreamtide AI" → AI activation sequence (see AI_SYSTEM.md)

**Critical:** No face visible until AI activation.

**Acceptance:**
- [ ] Particles animate continuously at 60fps (high tier)
- [ ] Mouse moves particles subtly
- [ ] AI button triggers full activation sequence
- [ ] Hero typography stagger completes on load

---

### Section 2 — Digital Identity

**Content:**
- Section title: "Digital Identity"
- Animated timeline of career milestones
- Statistics row (e.g., years experience, projects shipped, technologies)
- Experience cards with role, company, period, summary

**Interactions:**
- Timeline draws on scroll (SVG path animation or GSAP)
- Stats count up when in view
- Experience cards: lift, tilt, glow on hover
- Staggered card entrance

**Background:** Subtle grid fade at section bottom.

**Acceptance:**
- [ ] Timeline animates once on scroll enter
- [ ] Stats count from 0 to target
- [ ] Cards have full hover motion set

---

### Section 3 — Tech Universe

**Content:**
- Section title: "Tech Universe"
- Subtitle describing stack philosophy
- Technologies: Node.js, React, Next.js, MongoDB, TypeScript (+ extensible)

**3D:**
- Each tech icon is an independent floating 3D object (low-poly logo meshes or textured planes)
- Orbital drift paths; no collision
- Connecting lines (optional, subtle) between related nodes

**Interactions:**
- Hover: icon scales, glows, label appears
- Parallax depth on scroll

**Acceptance:**
- [ ] Icons float independently
- [ ] Hover glow and label work per icon
- [ ] Low tier: CSS floating icons fallback

---

### Section 4 — Projects

**Content:**
- Section title: "Projects"
- 3–6 featured project cards
- Filter chips (All, Web, AI, Mobile, etc.)

**3D / Visual:**
- Project cards with 3D preview thumbnail (R3F mini-canvas per card OR shared canvas with viewport detection)
- Hover: expand, tilt, glow intensify

**Interactions:**
- Filter: smooth layout animation (Framer `layout`)
- Card click: expand to modal with case study preview
- Modal: glass panel, project details, links

**Acceptance:**
- [ ] Filter animates smoothly
- [ ] Cards tilt and glow on hover
- [ ] Modal opens/closes with animation

---

### Section 5 — Services

**Content:**
- Section title: "Services"
- Service cards: Web Development, AI Integration, UI/UX, Consulting (customize in content)

**Interactions:**
- Card hover: particle burst from cursor point
- Animated border trace on hover
- Icon float + pulse

**Acceptance:**
- [ ] Particle burst fires on hover
- [ ] Border animation visible
- [ ] Cards lift on hover

---

### Section 6 — Final CTA

**Content:**
- Large cinematic headline: "Let's Build Something Intelligent"
- Subtext + CTA button → Contact

**Background:**
- `Galaxy` background variant
- Floating light orbs
- Deep parallax layers

**Interactions:**
- Text scale reveal on scroll
- CTA magnetic button with strong glow
- Lights drift toward cursor (subtle)

**Acceptance:**
- [ ] Galaxy background renders
- [ ] Cinematic scroll reveal
- [ ] CTA navigates to `/contact`

---

## About (`/about`)

Five sections. Heavy scroll animations.

### Section 1 — Hero
- Title: "About Dreamtide"
- Portrait alternative: abstract particle silhouette or geometric avatar (NOT realistic photo)
- `NebulaFog` background

### Section 2 — Journey
- Narrative prose blocks with parallax images/graphics
- Blur reveal per paragraph

### Section 3 — Timeline
- Vertical timeline with year markers
- Alternating left/right cards on desktop
- Line draws on scroll

### Section 4 — Skills
- Categorized skill groups (Frontend, Backend, AI, DevOps, Design)
- Animated progress bars or orbiting skill pills
- Hover: skill detail tooltip

### Section 5 — Philosophy & Achievements
- Philosophy: 3 pillar cards (Code, Craft, Intelligence)
- Achievements: certifications, awards, metrics
- Staggered entrance

**Acceptance:**
- [ ] All 5 sections have distinct scroll animations
- [ ] Timeline draws progressively
- [ ] No animation jank on scroll

---

## Projects (`/projects`)

Five sections.

### Section 1 — Hero
- Title: "Projects"
- Subtitle + ambient `Starfield`

### Section 2 — Featured Projects
- 2 large hero project showcases
- Full-width cards with video/GIF preview
- Parallax on scroll

### Section 3 — Project Grid
- Filterable masonry or uniform grid
- Every card: tilt, glow, animated preview on hover

### Section 4 — Case Studies
- Expandable case study rows
- Problem → Solution → Stack → Result format
- Accordion or horizontal scroll

### Section 5 — GitHub Showcase
- Live GitHub stats (optional API) or static highlight
- Repo cards with star count, language badge
- Link to GitHub profile

**Modal (global):**
- Project detail modal: images, description, tech stack, live link, GitHub link
- Smooth open/close; focus trap; ESC to close

**Acceptance:**
- [ ] Grid filter works with layout animation
- [ ] Every card has tilt + glow + preview
- [ ] Modal is accessible

---

## Services (`/services`)

Four sections.

### Section 1 — Hero
- Title: "Services"
- `AnimatedGrid` background

### Section 2 — Services
- Detailed service cards with icon, description, deliverables list
- Hover interactions per design system

### Section 3 — Development Process
- **Workflow animation:** Discovery → Planning → Development → Testing → Deployment
- Horizontal stepper that advances on scroll (pinned section)
- Each step: icon animates in, description fades up
- Connecting line progresses with scroll progress

### Section 4 — Pricing / CTA
- Pricing tiers or "Let's discuss" CTA
- Contact button → `/contact`

**Acceptance:**
- [ ] Workflow animation pins and progresses through 5 steps
- [ ] Each step animates distinctly
- [ ] CTA links to contact

---

## Contact (`/contact`)

Four sections.

### Section 1 — Hero
- Title: "Get in Touch"
- `ParticleField` with cursor reactivity

### Section 2 — Contact Form
- Fields: Name, Email, Subject, Message
- Inputs: border glow animates while typing
- Submit button: glow + ripple
- Form validation + success/error states
- Backend: API route or Formspree/Resend (v1: `/api/contact` with email service)

### Section 3 — Social Links
- GitHub, LinkedIn, Twitter/X, Email
- Icons: float, glow on hover
- Magnetic hover

### Section 4 — Final CTA
- "Ready to start?" reinforcement
- Return home or scroll to form

**Acceptance:**
- [ ] Inputs animate on focus/type
- [ ] Particles react to cursor in hero
- [ ] Form submits with feedback state
- [ ] Social links open in new tab

---

## Cross-Page Component Map

| Component | Home | About | Projects | Services | Contact |
|-----------|------|-------|----------|----------|---------|
| LivingBackground | ✓ | ✓ | ✓ | ✓ | ✓ |
| Navigation | ✓ | ✓ | ✓ | ✓ | ✓ |
| PageTransition | ✓ | ✓ | ✓ | ✓ | ✓ |
| ChatPanel (if AI activated) | ✓ | ✓ | ✓ | ✓ | ✓ |
| Footer | ✓ | ✓ | ✓ | ✓ | ✓ |

AI chat panel persists across routes once activated (global layout mount).
