"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "The Gram", href: "#feed" },
  { label: "Watch", href: "#watch" },
  { label: "Story", href: "#story" },
  { label: "Holler", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const openBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean) as Element[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      {
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (open && closeBtnRef.current) {
      closeBtnRef.current.focus();
    }
    if (!open && openBtnRef.current) {
      openBtnRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-cream/85 backdrop-blur-md border-b-2 border-ink"
            : "bg-transparent border-b-2 border-transparent"
        )}
      >
        <nav
          className="mx-auto max-w-[1400px] px-4 md:px-8 h-16 md:h-20 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            href="#top"
            className="relative h-12 md:h-16 w-auto flex items-center"
            aria-label="Arablaq Media home"
          >
            <img
              src="/arablaq-logo.svg"
              alt="Arablaq Media logo"
              className="h-full w-auto object-contain"
            />
            <span className="ml-2 inline-block w-2 h-2 md:w-2.5 md:h-2.5 bg-magenta rounded-full animate-blink shrink-0" />
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {links.map((l) => {
              const isActive = activeSection === l.href;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "font-mono text-xs uppercase tracking-widest px-3 py-2.5 min-h-[44px] flex items-center transition-colors rounded-sm",
                      isActive
                        ? "bg-ink text-cream"
                        : "hover:bg-ink hover:text-cream"
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/2347070593703?text=Hi%20Arablaq!%20I%27d%20love%20to%20start%20a%20project%20with%20you."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex font-mono text-xs uppercase tracking-widest bg-ink text-cream px-4 py-3 min-h-[44px] items-center hover:bg-magenta transition-colors rounded-sm"
            >
              Start a project →
            </a>
            <a
              href="https://www.instagram.com/arablaq_media/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Arablaq Media on Instagram"
              className="hidden sm:inline-flex items-center justify-center w-11 h-11 border-2 border-ink hover:bg-lime transition-colors rounded-sm"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              ref={openBtnRef}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 border-2 border-ink rounded-sm"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div
              className="absolute inset-0 bg-ink/60"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
              className="absolute right-0 top-0 h-full w-[82%] max-w-sm bg-cream border-l-2 border-ink p-6 flex flex-col"
            >
              <div className="flex items-center justify-between mb-8">
                <img
                  src="/arablaq-logo.svg"
                  alt="Arablaq Media logo"
                  className="h-12 w-auto object-contain"
                />
                <button
                  ref={closeBtnRef}
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex items-center justify-center w-11 h-11 border-2 border-ink rounded-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ul className="flex flex-col gap-1">
                {links.map((l, i) => {
                  const isActive = activeSection === l.href;
                  return (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.04 * i + 0.1 }}
                    >
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "block font-display text-4xl font-extrabold uppercase tracking-tight py-2.5 min-h-[48px] transition-colors",
                          isActive ? "text-magenta" : "hover:text-magenta"
                        )}
                      >
                        {l.label}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="mt-auto pt-6 border-t-2 border-ink flex flex-col gap-3">
                <a
                  href="https://wa.me/2347070593703?text=Hi%20Arablaq!%20I%27d%20love%20to%20start%20a%20project%20with%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center font-mono text-xs uppercase tracking-widest bg-ink text-cream px-4 py-3.5 min-h-[44px] flex items-center justify-center rounded-sm"
                >
                  Start a project →
                </a>
                <a
                  href="https://www.instagram.com/arablaq_media/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest border-2 border-ink px-4 py-3.5 min-h-[44px] rounded-sm"
                >
                  <Instagram className="w-4 h-4" /> @arablaq_media
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
