import type { Metadata } from "next";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "About",
  description: "The journey, skills, and philosophy behind Dreamtide.",
};

const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Three.js",
  "AI Integration",
];

const milestones = [
  {
    year: "2021",
    title: "First production apps",
    description: "Shipped full-stack products with React and Node.js.",
  },
  {
    year: "2023",
    title: "Immersive web craft",
    description: "Moved into WebGL, GSAP, and cinematic scroll experiences.",
  },
  {
    year: "2025",
    title: "AI-native development",
    description: "Integrating voice, intelligence, and interactive 3D guides.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section className="pt-8">
        <GsapReveal variant="blurIn">
          <SectionHeading
            eyebrow="About"
            title="The mind behind Dreamtide"
            subtitle="A full-stack developer crafting immersive, intelligent web experiences."
            variant="display"
          />
        </GsapReveal>
      </Section>

      <Section className="pt-0">
        <GsapReveal variant="fadeUp">
          <Card>
            <p className="text-lg leading-relaxed text-text-muted">
              I build at the intersection of artificial intelligence and
              cinematic web craft — turning portfolios into living digital
              universes where every element breathes, reacts, and tells a
              story.
            </p>
          </Card>
        </GsapReveal>
      </Section>

      <Section>
        <GsapReveal variant="fadeUp">
          <SectionHeading
            title="Journey"
            subtitle="Key milestones on the path to Dreamtide."
          />
        </GsapReveal>
        <div className="space-y-6">
          {milestones.map((item, index) => (
            <GsapReveal key={item.year} variant="slideLeft" delay={index * 0.1}>
              <div className="glass flex flex-col gap-3 rounded-2xl p-6 md:flex-row md:items-center md:gap-8">
                <span className="font-mono text-2xl font-bold text-cyan">
                  {item.year}
                </span>
                <div>
                  <h3 className="text-display text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">
                    {item.description}
                  </p>
                </div>
              </div>
            </GsapReveal>
          ))}
        </div>
      </Section>

      <Section>
        <GsapReveal variant="scaleIn">
          <SectionHeading
            title="Core Skills"
            subtitle="Technologies I work with daily."
          />
        </GsapReveal>
        <GsapReveal variant="fadeIn" delay={0.15}>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill}>{skill}</Badge>
            ))}
          </div>
        </GsapReveal>
      </Section>
    </>
  );
}
