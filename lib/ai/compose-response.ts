import biography from "@/content/biography.json";
import skills from "@/content/skills.json";
import projects from "@/content/projects.json";
import experience from "@/content/experience.json";
import services from "@/content/services.json";
import education from "@/content/education.json";
import workflow from "@/content/workflow.json";
import type { Intent } from "./intents";

export function composeResponse(intent: Intent): string {
  switch (intent) {
    case "greeting":
      return `Hello. I'm Dreamtide AI, your guide through this digital universe. Ask me about skills, projects, experience, or how to get in touch.`;

    case "biography":
      return `${biography.name} is the brand of ${biography.fullName}, a ${biography.role}. ${biography.summary} Based in ${biography.location}.`;

    case "skills": {
      const list = skills.categories
        .map((c) => `${c.name}: ${c.skills.join(", ")}`)
        .join(". ");
      return `My core skills span ${list}.`;
    }

    case "projects": {
      const list = projects.projects
        .slice(0, 4)
        .map((p) => `${p.title} — ${p.description}`)
        .join(" ");
      return `Featured projects include: ${list}`;
    }

    case "experience": {
      const roles = experience.experience
        .map((e) => `${e.role} at ${e.company} (${e.period})`)
        .join(". ");
      return `My experience: ${roles}. Over ${experience.stats.yearsExperience} years with ${experience.stats.projectsShipped}+ projects shipped.`;
    }

    case "services": {
      const list = services.services.map((s) => s.title).join(", ");
      return `I offer ${list}. Each engagement is tailored to your vision — from MVPs to immersive WebGL experiences.`;
    }

    case "education":
      return education.education
        .map((e) => `${e.degree} — ${e.description}`)
        .join(" ");

    case "workflow": {
      const steps = workflow.steps.map((s) => s.name).join(" → ");
      return `My development process: ${steps}. I believe in transparent communication and iterative delivery.`;
    }

    case "contact":
      return `You can reach me at ${biography.email}${biography.phone ? ` or ${biography.phone}` : ""}. Visit the Contact page to send a message directly.`;

    default:
      return `I can tell you about biography, skills, projects, experience, services, education, workflow, or contact. What would you like to explore?`;
  }
}
