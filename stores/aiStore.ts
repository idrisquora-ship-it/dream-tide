"use client";

import { create } from "zustand";
import type { AIPhase, AIState, Message } from "@/types";

interface AIStore {
  phase: AIPhase;
  state: AIState;
  isPanelOpen: boolean;
  messages: Message[];
  isVoiceActive: boolean;
  audioLevel: number;
  hasActivated: boolean;

  activate: () => void;
  setPhase: (phase: AIPhase) => void;
  setState: (state: AIState) => void;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
  addMessage: (role: Message["role"], content: string) => void;
  setVoiceActive: (active: boolean) => void;
  setAudioLevel: (level: number) => void;
  sendMessage: (text: string) => Promise<void>;
  playWelcome: () => Promise<void>;
}

const WELCOME_LINES = [
  "Hello, welcome to Dreamtide.",
  "I'm your AI guide.",
  "Ask me anything about Dreamtide.",
];

let audioCtx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let currentAudio: HTMLAudioElement | null = null;
let levelRaf: number | null = null;

async function speakText(
  text: string,
  onLevel: (level: number) => void,
): Promise<void> {
  const response = await fetch("/api/ai/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) throw new Error("TTS failed");

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);

  return new Promise((resolve, reject) => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }

    const audio = new Audio(url);
    currentAudio = audio;

    if (!audioCtx) audioCtx = new AudioContext();
    const source = audioCtx.createMediaElementSource(audio);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    analyser.connect(audioCtx.destination);

    const data = new Uint8Array(analyser.frequencyBinCount);

    const tick = () => {
      if (!analyser) return;
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      onLevel(Math.min(1, avg / 128));
      levelRaf = requestAnimationFrame(tick);
    };

    audio.onplay = () => {
      levelRaf = requestAnimationFrame(tick);
    };

    audio.onended = () => {
      if (levelRaf) cancelAnimationFrame(levelRaf);
      onLevel(0);
      URL.revokeObjectURL(url);
      currentAudio = null;
      resolve();
    };

    audio.onerror = () => {
      if (levelRaf) cancelAnimationFrame(levelRaf);
      onLevel(0);
      URL.revokeObjectURL(url);
      reject(new Error("Audio playback failed"));
    };

    audio.play().catch(reject);
  });
}

export const useAIStore = create<AIStore>((set, get) => ({
  phase: "dormant",
  state: "idle",
  isPanelOpen: false,
  messages: [],
  isVoiceActive: false,
  audioLevel: 0,
  hasActivated: false,

  activate: () => {
    if (get().hasActivated) return;
    set({ hasActivated: true, phase: "gathering" });
  },

  setPhase: (phase) => set({ phase }),
  setState: (state) => set({ state }),
  openPanel: () => set({ isPanelOpen: true }),
  closePanel: () => set({ isPanelOpen: false }),
  togglePanel: () => set((s) => ({ isPanelOpen: !s.isPanelOpen })),

  addMessage: (role, content) =>
    set((s) => ({
      messages: [
        ...s.messages,
        { id: `${Date.now()}-${Math.random()}`, role, content, timestamp: Date.now() },
      ],
    })),

  setVoiceActive: (isVoiceActive) => set({ isVoiceActive }),
  setAudioLevel: (audioLevel) => set({ audioLevel }),

  playWelcome: async () => {
    const { addMessage, setState, openPanel } = get();
    setState("speaking");
    openPanel();

    for (const line of WELCOME_LINES) {
      addMessage("assistant", line);
      try {
        await speakText(line, (level) => get().setAudioLevel(level));
      } catch {
        /* text still shown */
      }
      await new Promise((r) => setTimeout(r, 400));
    }

    setState("idle");
  },

  sendMessage: async (text) => {
    const { addMessage, setState } = get();
    if (!text.trim()) return;

    addMessage("user", text);
    setState("listening");
    await new Promise((r) => setTimeout(r, 300));
    setState("thinking");

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = (await res.json()) as { text?: string; error?: string };
      const reply = data.text ?? "I'm having trouble connecting. Try again.";
      addMessage("assistant", reply);
      setState("speaking");
      try {
        await speakText(reply, (level) => get().setAudioLevel(level));
      } catch {
        /* text shown */
      }
    } catch {
      addMessage("assistant", "I'm having trouble connecting. Please try again.");
    }

    setState("idle");
  },
}));
