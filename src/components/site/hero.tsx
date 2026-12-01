"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] bg-cream pt-16 md:pt-20 overflow-hidden"
    >
      {/* Floating stickers */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
        animate={{ opacity: 1, scale: 1, rotate: -12 }}
        transition={{ delay: 0.6, type: "spring", damping: 12 }}
        className="absolute top-[18%] left-[6%] z-20 hidden md:block"
      >
        <div className="bg-lime border-2 border-ink rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest shadow-brutal">
          ★ scroll-stopping work
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: 20 }}
        animate={{ opacity: 1, scale: 1, rotate: 8 }}
        transition={{ delay: 0.8, type: "spring", damping: 12 }}
        className="absolute top-[14%] right-[7%] z-20 hidden md:block"
      >
        <div className="bg-magenta text-cream border-2 border-ink rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest shadow-brutal">
          est. in the group chat
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, type: "spring", damping: 12 }}
        className="absolute bottom-[16%] left-[10%] z-20 hidden lg:block"
      >
        <div className="bg-grape text-cream border-2 border-ink rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-widest shadow-brutal rotate-[-6deg]">
          strategy + culture + chaos (controlled)
        </div>
      </motion.div>

      {/* Big spinning badge */}
      <motion.a
        href="#contact"
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.1, type: "spring", damping: 14 }}
        className="absolute bottom-[14%] right-[8%] z-20 hidden lg:flex items-center justify-center w-32 h-32"
      >
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full animate-spin-slow"
        >
          <defs>
            <path
              id="circlePath"
              d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
            />
          </defs>
          <text className="font-mono text-[15px] uppercase tracking-[0.3em] fill-ink">
            <textPath href="#circlePath">
              let&apos;s build something remarkable · let&apos;s build ·
            </textPath>
          </text>
        </svg>
        <div className="w-12 h-12 rounded-full bg-ink text-cream flex items-center justify-center">
          <Sparkles className="w-5 h-5" />
        </div>
      </motion.a>

      {/* Main type */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-4 md:px-8 pt-10 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-magenta animate-blink" />
          <span className="font-mono text-[11px] md:text-xs uppercase tracking-[0.3em]">
            Creative &amp; Marketing Agency · Nigeria → Worldwide
          </span>
        </motion.div>

        <h1 className="font-display font-extrabold uppercase leading-[0.85] tracking-[-0.04em] text-[11.5vw] sm:text-[15vw] md:text-[14vw] lg:text-[12.5vw]">
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, type: "spring", damping: 18 }}
            className="block"
          >
            Brands
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, type: "spring", damping: 18 }}
            className="block"
          >
            impossible
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, type: "spring", damping: 18 }}
            className="block"
          >
            to{" "}
            <span className="relative inline-block">
              <span className="relative z-10 text-cream">ignore</span>
              <span className="absolute inset-0 bg-ink -rotate-1 z-0" />
              <span className="absolute inset-x-0 -inset-y-1 bg-lime -z-10 rotate-1 sm:-inset-x-2" />
            </span>
            .
          </motion.span>
        </h1>

        <div className="mt-8 md:mt-12 grid md:grid-cols-12 gap-6 md:gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
            className="md:col-span-6 text-base md:text-lg leading-relaxed text-ink/80 max-w-xl"
          >
            We blend <strong className="text-ink">strategy</strong>,{" "}
            <strong className="text-ink">creativity</strong> &amp;{" "}
            <strong className="text-ink">culture</strong> to build brands &amp;
            projects people actually remember. No beige. No boring. Just work
            that stops the scroll.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="md:col-span-6 flex flex-col sm:flex-row gap-3 md:justify-end"
          >
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 bg-ink text-cream font-mono text-xs uppercase tracking-widest px-6 py-4 min-h-[52px] hover:bg-magenta transition-colors rounded-sm"
            >
              Book a vibe check
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 border-2 border-ink font-mono text-xs uppercase tracking-widest px-6 py-4 min-h-[52px] hover:bg-lime transition-colors rounded-sm"
            >
              See the receipts
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
      >
        <span className="font-mono text-xs md:text-[10px] uppercase tracking-[0.3em] text-ink/70">
          scroll, don&apos;t stroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.4, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4 text-ink" />
        </motion.div>
      </motion.div>

      {/* Decorative grid lines */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-[0.06]">
        <div className="h-full w-full bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-[size:80px_80px]" />
      </div>
    </section>
  );
}
