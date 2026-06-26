"use client";

import { GsapReveal } from "@/components/motion/GsapReveal";
import { ScrollParallax } from "@/components/motion/ScrollParallax";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerText } from "@/components/motion/StaggerText";
import { HeroCanvas } from "@/components/three/canvas/HeroCanvas";
import { ActivationButton } from "@/components/ai/ActivationButton";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { Badge } from "@/components/ui/Badge";
import { siteConfig } from "@/lib/site-config";
import experience from "@/content/experience.json";
import services from "@/content/services.json";
import projects from "@/content/projects.json";

export function HomePageContent() {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        <HeroCanvas />

        <ScrollParallax
          speed={0.4}
          className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2"
        >
          <div className="h-64 w-64 rounded-full bg-cyan/10 blur-3xl" />
        </ScrollParallax>

        <Section className="relative z-10 flex min-h-[calc(100vh-5rem)] items-center py-24">
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
            <Reveal>
              <p className="mb-4 font-mono text-sm tracking-[0.25em] text-cyan uppercase">
                Digital Universe
              </p>
            </Reveal>
            <StaggerText
              text="Dreamtide"
              as="h1"
              mode="char"
              className="text-display justify-center text-6xl font-bold sm:text-8xl md:text-9xl"
            />
            <Reveal delay={0.3}>
              <p className="mt-6 text-xl text-text-muted sm:text-2xl">
                {siteConfig.role}
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-text-muted">{siteConfig.tagline}</p>
            </Reveal>
            <Reveal delay={0.5} className="mt-10 flex flex-wrap justify-center gap-4">
              <Button href="/projects" size="lg">
                Explore Projects
              </Button>
              <ActivationButton />
            </Reveal>
          </div>
        </Section>
      </div>

      <Section id="identity">
        <GsapReveal variant="blurIn">
          <SectionHeading
            eyebrow="Digital Identity"
            title="Engineering the future"
            subtitle="Full-stack craft meets cinematic digital experiences."
            align="center"
          />
        </GsapReveal>
        <GsapReveal variant="scaleIn" className="mt-12">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-3">
            <StatCounter
              value={experience.stats.yearsExperience}
              suffix="+"
              label="Years Experience"
            />
            <StatCounter
              value={experience.stats.projectsShipped}
              suffix="+"
              label="Projects Shipped"
            />
            <StatCounter
              value={experience.stats.technologies}
              suffix="+"
              label="Technologies"
            />
          </div>
        </GsapReveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {experience.experience.map((item, i) => (
            <GsapReveal key={item.role} variant="fadeUp" delay={i * 0.1}>
              <Card variant="interactive" tilt>
                <p className="font-mono text-xs text-cyan">{item.period}</p>
                <h3 className="text-display mt-2 text-xl font-semibold">
                  {item.role}
                </h3>
                <p className="text-sm text-text-muted">{item.company}</p>
                <p className="mt-3 text-sm text-text-muted">{item.description}</p>
              </Card>
            </GsapReveal>
          ))}
        </div>
      </Section>

      <Section id="tech">
        <GsapReveal variant="blurIn">
          <SectionHeading
            eyebrow="Tech Universe"
            title="Tools of the trade"
            subtitle="Technologies powering intelligent digital experiences."
            align="center"
          />
        </GsapReveal>
        <div className="flex flex-wrap justify-center gap-3">
          {["Node.js", "React", "Next.js", "MongoDB", "TypeScript", "Three.js", "AI"].map(
            (tech, i) => (
              <GsapReveal key={tech} variant="scaleIn" delay={i * 0.05}>
                <div className="glass rounded-2xl px-6 py-4 text-center">
                  <Badge>{tech}</Badge>
                </div>
              </GsapReveal>
            ),
          )}
        </div>
      </Section>

      <Section id="projects">
        <GsapReveal variant="blurIn">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            subtitle="Interactive builds where engineering meets cinematic design."
            align="center"
          />
        </GsapReveal>
        <div className="grid gap-6 md:grid-cols-2">
          {projects.projects
            .filter((p) => p.featured)
            .map((project, i) => (
              <GsapReveal key={project.id} variant="fadeUp" delay={i * 0.1}>
                <Card variant="project" tilt>
                  <div className="p-6">
                    <Badge variant="status">{project.category}</Badge>
                    <h3 className="text-display mt-3 text-xl font-semibold">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-muted">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.map((t) => (
                        <Badge key={t}>{t}</Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              </GsapReveal>
            ))}
        </div>
        <div className="mt-8 text-center">
          <Button href="/projects" variant="outline">
            View All Projects
          </Button>
        </div>
      </Section>

      <Section id="services">
        <GsapReveal variant="blurIn">
          <SectionHeading
            eyebrow="Services"
            title="What I build"
            subtitle="Premium digital products engineered with precision."
            align="center"
          />
        </GsapReveal>
        <div className="grid gap-6 md:grid-cols-2">
          {services.services.slice(0, 4).map((service, i) => (
            <GsapReveal key={service.title} variant="fadeUp" delay={i * 0.1}>
              <Card variant="interactive" tilt>
                <h3 className="text-display text-lg font-semibold">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-text-muted">{service.description}</p>
              </Card>
            </GsapReveal>
          ))}
        </div>
      </Section>

      <Section id="cta">
        <GsapReveal variant="blurIn">
          <div className="glass rounded-3xl p-10 text-center md:p-16">
            <h2 className="text-display text-4xl font-bold sm:text-5xl">
              Let&apos;s build something intelligent
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-text-muted">
              Ready to enter a new dimension of digital craft? Let&apos;s create
              an experience the world remembers.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="/contact" size="lg">
                Start a Project
              </Button>
              <ActivationButton size="md" />
            </div>
          </div>
        </GsapReveal>
      </Section>
    </>
  );
}
