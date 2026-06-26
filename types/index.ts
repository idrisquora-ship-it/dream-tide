export type PerformanceTier = "high" | "medium" | "low";

export type AIPhase = "dormant" | "gathering" | "forming" | "awakened";

export type AIState = "idle" | "listening" | "thinking" | "speaking";

export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
}
