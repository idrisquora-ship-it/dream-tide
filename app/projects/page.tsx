"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { FilterChips } from "@/components/ui/FilterChips";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

const projects = [
  {
    title: "Neural Portfolio",
    category: "Web",
    description: "AI-powered immersive portfolio with WebGL particle systems.",
    stack: ["Next.js", "Three.js", "AI"],
  },
  {
    title: "Tide Analytics",
    category: "AI",
    description: "Real-time dashboard with predictive insights and voice UI.",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    title: "Cipher Commerce",
    category: "Web",
    description: "Cyberpunk e-commerce with cinematic scroll experiences.",
    stack: ["Next.js", "TypeScript", "GSAP"],
  },
  {
    title: "Orbit Mobile",
    category: "Mobile",
    description: "Cross-platform app with fluid gestures and dark UI.",
    stack: ["React Native", "TypeScript"],
  },
];

const filters = ["All", "Web", "AI", "Mobile"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <>
      <Section className="pt-8">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work"
          subtitle="Interactive builds where engineering meets cinematic design."
          variant="display"
        />
        <FilterChips options={filters} value={filter} onChange={setFilter} />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.1}>
              <Card variant="project" tilt>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-display text-xl font-semibold">
                      {project.title}
                    </h3>
                    <Badge variant="status">{project.category}</Badge>
                  </div>
                  <p className="mt-3 text-sm text-text-muted">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
