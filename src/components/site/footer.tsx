"use client";

import { Instagram, Youtube, ArrowUp } from "lucide-react";
import { Marquee } from "./marquee";

export function Footer() {
  return (
    <footer className="relative bg-ink text-cream dark-texture">
      {/* Marquee strip */}
      <Marquee
        items={[
          "Brands impossible to ignore",
          "Strategy + Creativity + Culture",
          "Arablaq Media",
          "Nigeria → Worldwide",
          "Let's build something remarkable",
        ]}
        variant="lime"
        fast
        separator="✦"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 md:px-8 py-14 md:py-20">
        {/* Logo panel */}
        <div className="border-b-2 border-cream/20 pb-10 md:pb-14 mb-10 md:mb-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <img
            src="/arablaq-logo.svg"
            alt="Arablaq Media logo"
            className="h-28 md:h-36 lg:h-40 w-auto object-contain invert brightness-200"
          />
          <div className="text-center md:text-right">
            <div className="font-mono text-xs md:text-[10px] uppercase tracking-[0.3em] text-cream/80 mb-2">
              Brands impossible to ignore
            </div>
            <div className="font-display text-2xl md:text-3xl font-extrabold uppercase text-cream leading-tight">
              Strategy · Creative · Social
            </div>
            <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest text-cream/70 mt-2">
              Nigeria → Worldwide
            </div>
          </div>
        </div>

        {/* Columns */}
        <div className="grid md:grid-cols-12 gap-8 md:gap-10">
          <div className="md:col-span-5">
            <p className="text-cream/85 text-base md:text-lg leading-relaxed max-w-md">
              A creative &amp; marketing agency blending strategy, creativity
              &amp; culture to build brands &amp; projects people remember. No
              beige. No boring.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/arablaq_media/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Arablaq Media on Instagram"
                className="inline-flex items-center justify-center w-11 h-11 border-2 border-cream/30 hover:bg-lime hover:text-ink hover:border-lime transition-colors rounded-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.youtube.com/@ArablaqMedia"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Arablaq Media on YouTube"
                className="inline-flex items-center justify-center w-11 h-11 border-2 border-cream/30 hover:bg-magenta hover:border-magenta transition-colors rounded-sm"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest text-cream/70 mb-4">
              Sitemap
            </div>
            <ul className="space-y-1">
              {[
                { l: "Work", h: "#work" },
                { l: "Services", h: "#services" },
                { l: "The Gram", h: "#feed" },
                { l: "Watch", h: "#watch" },
                { l: "Story", h: "#story" },
                { l: "Holler", h: "#contact" },
              ].map((i) => (
                <li key={i.h}>
                  <a
                    href={i.h}
                    className="font-display text-xl md:text-2xl font-bold uppercase hover:text-lime transition-colors inline-block py-1 min-h-[40px] flex items-center"
                  >
                    {i.l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest text-cream/70 mb-4">
              Holler
            </div>
            <ul className="space-y-1 font-display text-xl md:text-2xl font-bold uppercase">
              <li>
                <a
                  href="https://wa.me/2347070593703?text=Hi%20Arablaq!%20I%27d%20love%20to%20start%20a%20project%20with%20you."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-magenta transition-colors inline-block py-1 min-h-[40px] flex items-center"
                >
                  WhatsApp →
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/arablaq_media/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lime transition-colors inline-block py-1 min-h-[40px] flex items-center"
                >
                  @arablaq_media →
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@ArablaqMedia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-coral transition-colors inline-block py-1 min-h-[40px] flex items-center"
                >
                  @ArablaqMedia →
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-12 md:mt-16 pt-6 border-t-2 border-cream/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest text-cream/70">
            © {new Date().getFullYear()} Arablaq Media · Built different.
          </div>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-xs md:text-[10px] uppercase tracking-widest text-cream/85 hover:text-lime transition-colors min-h-[40px]"
          >
            Back to top
            <span className="inline-flex items-center justify-center w-8 h-8 border border-cream/30 group-hover:border-lime rounded-full">
              <ArrowUp className="w-3.5 h-3.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
