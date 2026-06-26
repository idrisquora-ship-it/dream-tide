import type { Metadata } from "next";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { Section } from "@/components/layout/Section";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description: "Development services and workflow by Dreamtide.",
};

const services = [
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web applications with modern React, Next.js, and robust APIs.",
  },
  {
    title: "AI Integration",
    description:
      "Voice interfaces, intelligent assistants, and AI-powered product features.",
  },
  {
    title: "Immersive UI / WebGL",
    description:
      "Three.js experiences, particle systems, and cinematic scroll narratives.",
  },
  {
    title: "Technical Consulting",
    description:
      "Architecture reviews, performance optimization, and creative engineering.",
  },
];

const workflow = [
  "Discovery",
  "Planning",
  "Development",
  "Testing",
  "Deployment",
];

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-8">
        <GsapReveal variant="blurIn">
          <SectionHeading
          eyebrow="Services"
          title="What I build"
          subtitle="Premium digital products engineered with precision and imagination."
          variant="display"
        />
        </GsapReveal>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <GsapReveal key={service.title} variant="fadeUp" delay={index * 0.1}>
              <Card variant="interactive" tilt>
                <h3 className="text-display text-xl font-semibold">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-text-muted">
                  {service.description}
                </p>
              </Card>
            </GsapReveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="Development Process"
          subtitle="A structured workflow from concept to launch."
        />
        <div className="flex flex-wrap gap-3">
          {workflow.map((step, index) => (
            <GsapReveal key={step} variant="scaleIn" delay={index * 0.08}>
              <div className="glass flex items-center gap-3 rounded-full px-5 py-3">
                <span className="font-mono text-xs text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-sm tracking-wide uppercase">
                  {step}
                </span>
              </div>
            </GsapReveal>
          ))}
        </div>
      </Section>

      <Section>
        <GsapReveal variant="blurIn" className="text-center">
          <h2 className="text-display text-3xl font-bold sm:text-4xl">
            Ready to build something intelligent?
          </h2>
          <div className="mt-8 flex justify-center">
            <Button href="/contact" size="lg">
              Start a Project
            </Button>
          </div>
        </GsapReveal>
      </Section>
    </>
  );
}
