"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { IconButton } from "@/components/ui/IconButton";
import { Typewriter } from "@/components/motion/Typewriter";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { useAIStore } from "@/stores/aiStore";
import { cn } from "@/lib/utils";

export function ChatPanel() {
  const {
    isPanelOpen,
    closePanel,
    messages,
    sendMessage,
    state,
    hasActivated,
  } = useAIStore();
  const [input, setInput] = useState("");

  const { supported, listening, toggle } = useSpeechRecognition((text) => {
    setInput(text);
    sendMessage(text);
  });

  if (!hasActivated) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage(input);
    setInput("");
  };

  return (
    <AnimatePresence>
      {isPanelOpen && (
        <motion.div
          className="fixed right-4 bottom-4 z-50 w-[calc(100%-2rem)] max-w-md md:right-6 md:bottom-6"
          initial={{ opacity: 0, x: 40, filter: "blur(8px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, x: 40, filter: "blur(8px)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassPanel variant="chat" className="flex max-h-[70vh] flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-glass-border px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-cyan shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                <span className="font-mono text-xs tracking-wider text-cyan uppercase">
                  Dreamtide AI
                </span>
              </div>
              <div className="flex gap-2">
                {supported && (
                  <IconButton
                    label={listening ? "Stop listening" : "Voice input"}
                    onClick={toggle}
                    className={cn(listening && "border-cyan/60 text-cyan")}
                  >
                    <MicIcon />
                  </IconButton>
                )}
                <IconButton label="Close chat" onClick={closePanel}>
                  <CloseIcon />
                </IconButton>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto p-4" data-lenis-prevent>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "max-w-[90%] rounded-2xl px-4 py-2 text-sm",
                    msg.role === "user"
                      ? "ml-auto bg-blue/20 text-text-primary"
                      : "bg-glass text-text-muted",
                  )}
                >
                  {msg.role === "assistant" ? (
                    <Typewriter text={msg.content} speed={25} />
                  ) : (
                    msg.content
                  )}
                </div>
              ))}
              {state === "thinking" && (
                <p className="font-mono text-xs text-cyan">Thinking...</p>
              )}
              {listening && (
                <p className="font-mono text-xs text-cyan">Listening...</p>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-glass-border p-4"
            >
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Dreamtide..."
                  className="flex-1 rounded-xl bg-void-elevated px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-cyan/40"
                  disabled={state === "speaking" || state === "thinking"}
                />
                <button
                  type="submit"
                  className="rounded-xl bg-cyan/20 px-4 py-2 font-mono text-xs text-cyan uppercase transition-colors hover:bg-cyan/30"
                >
                  Send
                </button>
              </div>
            </form>
          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function MicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      <path d="M8 1a3 3 0 00-3 3v4a3 3 0 006 0V4a3 3 0 00-3-3zM4 7a4 4 0 008 0V4a4 4 0 00-8 0v3zm-2 0a6 6 0 0012 0h-1a5 5 0 01-10 0H2zm5 6v2h2v-2H7z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
