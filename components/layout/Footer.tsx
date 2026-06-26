import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-glass-border bg-void-elevated/50">
      <div className="mx-auto flex w-full max-w-[var(--content-max-width)] flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <Link href="/" className="text-display text-lg font-bold">
            Dreamtide
          </Link>
          <p className="mt-2 text-sm text-text-muted">{siteConfig.role}</p>
          <div className="mt-3 flex flex-col gap-1 text-sm text-text-muted">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="transition-colors hover:text-cyan"
            >
              {siteConfig.contact.email}
            </a>
            {siteConfig.contact.phone && (
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-cyan"
              >
                {siteConfig.contact.phone}
              </a>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          {siteConfig.nav.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono text-xs tracking-wider text-text-muted uppercase transition-colors hover:text-cyan"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="border-t border-glass-border py-4 text-center">
        <p className="font-mono text-xs text-text-muted">
          © {year} {siteConfig.name}. Crafted in the digital universe.
        </p>
      </div>
    </footer>
  );
}
