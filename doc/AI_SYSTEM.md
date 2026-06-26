# Dreamtide — AI System Specification

## 1. Overview

The Dreamtide AI is a **digital representative** — not a generic chatbot. It guides visitors through the portfolio via voice and text, with a particle-composed face that reflects cognitive state in real time.

### Core Capabilities

- Answer questions about biography, skills, projects, experience, services, tech stack, education, workflow, and contact
- Accept input via **typing** or **voice** (Web Speech API)
- Respond with **spoken audio** (ElevenLabs) and **written text** in the chat panel
- Synchronize face particle behavior with conversation state

---

## 2. Activation Sequence

Triggered exclusively by clicking **"Ask Dreamtide AI"** on the home hero.

### Timeline (GSAP master timeline)

| Time | Event | Systems |
|------|-------|---------|
| `0.0s` | Button pulse feedback | UI |
| `0.0–2.5s` | Particles gather toward face centroid | HeroParticles → target positions |
| `2.5–5.0s` | Face forms from gathered particles | FaceParticleSystem, formation uniform 0→1 |
| `5.0s` | Eyes illuminate | Eye region emissive spike |
| `5.2s` | Energy pulse | Radial wave shader + brief bloom |
| `5.5s` | Head rotates ~15° toward user | Rotation lerp |
| `5.8s` | Chat panel slides in | Framer Motion |
| `6.0s` | Welcome speech begins | TTS queue |

### Welcome Script (fixed, not LLM-generated)

1. "Hello, welcome to Dreamtide."
2. "I'm your AI guide."
3. "Ask me anything about Dreamtide."

Speech starts **only after** face formation completes. No speaking during `gathering` or `forming` phases.

---

## 3. Particle Face Technical Spec

### 3.1 Source Asset

- File: `/face.glb` (project root, ~4.3MB)
- Usage: **geometry extraction only**
- Never add the GLB mesh to the scene graph as a visible object

### 3.2 Vertex Processing Pipeline

```
face.glb
    │
    ▼ GLTFLoader (lazy)
Mesh geometry
    │
    ▼ mergeVertices / sample
Float32Array positions[N×3]
    │
    ├──► Region tagging (eye L/R, mouth, jaw, brow, cheek, other)
    ├──► Scatter positions (random offset for formation anim)
    ├──► Rest positions (original)
    └──► Optional: precomputed neighbors for wave propagation
    │
    ▼
BufferGeometry + ShaderMaterial
    │
    ▼
Points / InstancedMesh render
```

### 3.3 Shader Uniforms (per frame)

| Uniform | Type | Purpose |
|---------|------|---------|
| `uTime` | float | Global time |
| `uFormation` | float | 0 dormant → 1 fully formed |
| `uState` | int | idle/listening/thinking/speaking |
| `uBreathe` | float | Sinusoidal chest expansion |
| `uBlink` | float | 0–1 eye region dimming |
| `uEyeFocus` | vec2 | Gaze offset |
| `uHeadRot` | vec3 | Subtle euler sway |
| `uAudioLevel` | float | 0–1 from AnalyserNode |
| `uEnergyWave` | float | Propagating wave phase |
| `uBrightness` | float | Global intensity multiplier |
| `uMouse` | vec2 | Subtle parallax toward cursor |

### 3.4 State Behaviors

#### Idle (post-activation default)
- Breathing: slow `sin(uTime * 0.8)` scale on Y axis (~2% amplitude)
- Particle drift: per-particle noise offset, amplitude 0.002
- Head sway: `sin/cos` composite, max 2° rotation
- Blink: random interval 3–6s, 150ms duration, eye region intensity drop
- Subtle eye movement: slow random walk on `uEyeFocus`
- Energy flow: wave travels across face every 8–12s

#### Listening
- Eyes focus toward chat input direction
- Head leans forward ~3°
- Non-face-region particles tighten (lerp scatter offset toward 0)
- Slight cyan brighten on eye particles

#### Thinking
- 15–20% of particles enter orbit path around head center
- Energy waves: increased `uEnergyWave` frequency
- Brightness: Perlin flicker on `uBrightness` (0.8–1.2)
- Duration: from API request start until first TTS byte

#### Speaking
- **No lip-sync mesh animation**
- Mouth region: `scale` pulse driven by `uAudioLevel` (mouth vertices expand/contract)
- Jaw: subtle downward shift proportional to amplitude
- Nearby particles: high-frequency micro-vibration (`sin(uTime * 40) * uAudioLevel * 0.001`)
- Brightness pulse synced to voice envelope
- Natural blinks continue (reduced frequency)
- Head micro-movements: small nods and sways

### 3.5 Visual Constraints

- Face is **only** glowing particles — no skin texture, no realistic human render
- Point size: 1.5–3px screen space with soft falloff
- Colors: cyan core, blue/purple edge falloff
- Additive blending on particles

---

## 4. Conversation UI (`components/ai`)

### 4.1 ChatPanel Layout

```
┌─────────────────────────────────────┐
│  ◉ Dreamtide AI          [voice] [×]│  ← glass header
├─────────────────────────────────────┤
│                                     │
│  [message bubbles — user / AI]      │  ← scrollable
│                                     │
├─────────────────────────────────────┤
│  [text input]              [send]   │
│  ● listening... (when voice active) │
└─────────────────────────────────────┘
```

- Position: slides from right on desktop; bottom sheet on mobile
- Glassmorphism per design system
- Messages animate in: fade + slide up, 300ms
- AI responses: typewriter text reveal synced with speech start

### 4.2 Input Modes

| Mode | Trigger | Technology |
|------|---------|------------|
| Text | Type + Send / Enter | React controlled input |
| Voice | Mic button toggle | Web Speech API `SpeechRecognition` |

- Voice shows interim transcript in input field
- On final transcript: auto-submit to chat flow
- Mic button pulses while listening (cyan glow)

### 4.3 Output

| Channel | Technology |
|---------|------------|
| Audio | ElevenLabs via `POST /api/ai/tts` |
| Text | Rendered in chat bubble |

Audio plays through `HTMLAudioElement` or `AudioContext`; `AnalyserNode` feeds `uAudioLevel` to face shaders during `speaking` state.

---

## 5. Backend AI Logic

### 5.1 `/api/ai/chat`

**Request:**
```json
{
  "message": "What projects have you built?",
  "history": [{ "role": "user", "content": "..." }, ...]
}
```

**Response:**
```json
{
  "text": "I've built several projects including...",
  "intent": "projects"
}
```

**Implementation approach (v1):**
- Load structured content from `content/*.json`
- System prompt from `content/system-prompt.md` defines persona and boundaries
- Use intent classification (keyword + lightweight matching) to select relevant content chunks
- Compose response from templates + retrieved facts (deterministic, fast, no hallucination)
- **v1.1 optional:** Upgrade to LLM API with RAG over content files

### 5.2 `/api/ai/tts`

**Request:**
```json
{ "text": "Hello, welcome to Dreamtide." }
```

**Response:** `audio/mpeg` stream

- Voice ID configured via `ELEVENLABS_VOICE_ID`
- Cache common phrases (welcome script) at build time in `public/audio/`
- Rate limit: 30 requests/minute per IP

### 5.3 Knowledge Base Structure

`content/biography.json`:
```json
{
  "name": "Dreamtide",
  "role": "Full Stack Developer",
  "summary": "...",
  "location": "...",
  "email": "...",
  "social": { "github": "", "linkedin": "", "twitter": "" }
}
```

Similar files for: `skills.json`, `projects.json`, `experience.json`, `services.json`, `education.json`, `workflow.json`

### 5.4 Intent Map

| Intent | Triggers (examples) | Content source |
|--------|---------------------|----------------|
| `biography` | who are you, about you, background | biography.json |
| `skills` | skills, technologies, stack | skills.json |
| `projects` | projects, portfolio, work | projects.json |
| `experience` | experience, jobs, career | experience.json |
| `services` | services, hire, freelance | services.json |
| `education` | education, degree, school | education.json |
| `workflow` | process, how you work | workflow.json |
| `contact` | contact, email, reach | biography.json |
| `fallback` | unmatched | Polite redirect to topics |

---

## 6. State Management (`stores/aiStore`)

```typescript
type AIPhase = 'dormant' | 'gathering' | 'forming' | 'awakened';
type AIState = 'idle' | 'listening' | 'thinking' | 'speaking';

interface AIStore {
  phase: AIPhase;
  state: AIState;
  isPanelOpen: boolean;
  messages: Message[];
  isVoiceActive: boolean;
  audioLevel: number; // 0-1, updated per frame during speech

  activate: () => void;
  sendMessage: (text: string) => Promise<void>;
  toggleVoice: () => void;
  setAudioLevel: (level: number) => void;
}
```

Subscribers:
- `FaceParticleSystem` → `phase`, `state`, `audioLevel`
- `HeroParticles` → `phase`
- `ChatPanel` → `messages`, `isPanelOpen`, `state`
- `useSpeechRecognition` → `toggleVoice`, `sendMessage`

---

## 7. ElevenLabs Integration

| Setting | Value |
|---------|-------|
| Model | `eleven_multilingual_v2` or latest stable |
| Stability | 0.5 |
| Similarity boost | 0.75 |
| Style | 0.3 (slightly expressive, not dramatic) |

Voice selection: calm, intelligent, slightly warm — cyberpunk guide aesthetic.

---

## 8. Web Speech API

```typescript
// hooks/useSpeechRecognition.ts
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
recognition.continuous = false;
recognition.interimResults = true;
recognition.lang = 'en-US';
```

**Fallback:** If unsupported, hide mic button; text-only mode.

**Error handling:**
- `no-speech`: show subtle hint, return to idle
- `not-allowed`: prompt user to enable microphone permission

---

## 9. Error & Edge Cases

| Scenario | Behavior |
|----------|----------|
| TTS API failure | Show text only; face stays in idle |
| Chat API timeout | "I'm having trouble connecting. Try again." (spoken if TTS works) |
| User activates AI twice | Ignore; already awakened |
| User navigates away mid-speech | Abort audio; reset face to idle on return |
| Long response | Chunk TTS by sentences; queue playback |

---

## 10. Acceptance Criteria (AI System)

- [ ] Face is invisible until "Ask Dreamtide AI" clicked
- [ ] Formation animation completes in 4–6 seconds
- [ ] Welcome script plays automatically after formation
- [ ] Text and voice input both work
- [ ] All responses are spoken AND displayed as text
- [ ] Face reflects idle / listening / thinking / speaking states
- [ ] Mouth region pulses with speech (no realistic lips)
- [ ] AI answers accurately from content files for all intent categories
- [ ] API keys never exposed to client
- [ ] Graceful degradation without microphone or ElevenLabs
