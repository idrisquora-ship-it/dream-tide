import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/layout/Section";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Dreamtide.",
};

export default function ContactPage() {
  return (
    <>
      <Section className="pt-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          subtitle="Have a project in mind? Let's build something extraordinary."
          variant="display"
        />
      </Section>

      <Section className="pt-0">
        <div className="grid gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <GlassPanel className="p-6 sm:p-8">
              <ContactForm />
            </GlassPanel>
          </Reveal>

          <Reveal delay={0.2} className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
                  Email
                </p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-2 block text-lg text-cyan transition-opacity hover:opacity-80"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              {siteConfig.contact.phone && (
                <div>
                  <p className="font-mono text-xs tracking-wider text-text-muted uppercase">
                    Phone
                  </p>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                    className="mt-2 block text-lg text-text-primary transition-colors hover:text-cyan"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
              )}
              <p className="text-sm text-text-muted">
                Messages are delivered securely via Resend. I typically respond
                within 24–48 hours.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
