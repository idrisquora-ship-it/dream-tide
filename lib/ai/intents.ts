export type Intent =
  | "biography"
  | "skills"
  | "projects"
  | "experience"
  | "services"
  | "education"
  | "workflow"
  | "contact"
  | "greeting"
  | "fallback";

const intentPatterns: Record<Intent, string[]> = {
  biography: [
    "who are you",
    "about you",
    "background",
    "biography",
    "tell me about",
    "introduce",
  ],
  skills: ["skill", "technology", "tech stack", "stack", "tools", "expertise"],
  projects: ["project", "portfolio", "work", "built", "case study"],
  experience: ["experience", "career", "job", "work history", "years"],
  services: ["service", "hire", "freelance", "offer", "help me build"],
  education: ["education", "degree", "school", "study", "learned"],
  workflow: ["workflow", "process", "how do you work", "methodology"],
  contact: ["contact", "email", "phone", "reach", "get in touch", "hire you"],
  greeting: ["hello", "hi", "hey", "good morning", "good evening"],
  fallback: [],
};

export function classifyIntent(message: string): Intent {
  const lower = message.toLowerCase().trim();
  for (const [intent, patterns] of Object.entries(intentPatterns)) {
    if (intent === "fallback" || intent === "greeting") continue;
    if (patterns.some((p) => lower.includes(p))) return intent as Intent;
  }
  if (intentPatterns.greeting.some((p) => lower.includes(p))) return "greeting";
  return "fallback";
}
