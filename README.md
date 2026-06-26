# Dreamtide

An immersive interactive developer portfolio — a living digital universe with AI guide, WebGL backgrounds, and cinematic motion.

**Live repo:** [github.com/idrisquora-ship-it/dream-tide](https://github.com/idrisquora-ship-it/dream-tide)

## Features

- Particle-composed AI face guide (from GLB geometry, never rendered as mesh)
- Voice + text conversation with ElevenLabs TTS
- Living WebGL backgrounds per route
- Lenis smooth scroll + GSAP ScrollTrigger
- Full design system with magnetic UI, glassmorphism, cinematic transitions
- Contact form via Resend

## Tech Stack

Next.js 15 · React 19 · TypeScript · TailwindCSS · Three.js · R3F · Drei · GSAP · Framer Motion · Lenis · ElevenLabs · Resend · Vercel

## Setup

```bash
npm install
cp .env.example .env.local
# Fill in ELEVENLABS_API_KEY, ELEVENLABS_VOICE_ID, RESEND_API_KEY, CONTACT_EMAIL, CONTACT_PHONE
npm run dev
```

## Environment Variables

See `.env.example` for all required keys.

## Deploy

Deploy to [Vercel](https://vercel.com) and add environment variables in the project settings.
