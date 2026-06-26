"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useScrolled } from "@/hooks/useScrolled";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/uiStore";
import { MobileNav } from "./MobileNav";

export function Navigation() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const { isMobileNavOpen, closeMobileNav, toggleMobileNav } = useUIStore();

  useEffect(() => {
    closeMobileNav();
  }, [pathname, closeMobileNav]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-glass-border bg-void/70 py-3 backdrop-blur-xl"
            : "bg-transparent py-5",
        )}
      >
        <div className="mx-auto flex w-full max-w-[var(--content-max-width)] items-center justify-between px-6">
          <Link href="/" className="group flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_12px_rgba(34,211,238,0.8)] transition-transform group-hover:scale-125" />
            <span className="text-display text-lg font-bold tracking-tight">
              Dreamtide
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {siteConfig.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                    active ? "text-cyan" : "text-text-muted hover:text-text-primary",
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute right-4 bottom-1 left-4 h-px bg-gradient-to-r from-transparent via-cyan to-transparent"
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
            aria-label={isMobileNavOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileNavOpen}
            onClick={toggleMobileNav}
          >
            <span
              className={cn(
                "h-px w-5 bg-text-primary transition-all duration-300",
                isMobileNavOpen && "translate-y-[3.5px] rotate-45",
              )}
            />
            <span
              className={cn(
                "h-px w-5 bg-text-primary transition-all duration-300",
                isMobileNavOpen && "-translate-y-[3.5px] -rotate-45",
              )}
            />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isMobileNavOpen && <MobileNav onClose={closeMobileNav} />}
      </AnimatePresence>
    </>
  );
}
