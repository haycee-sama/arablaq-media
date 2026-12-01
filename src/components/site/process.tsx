"use client";

import { motion } from "framer-motion";
import { Search, Lightbulb, PenTool, Rocket } from "lucide-react";

const steps = [
  {
    n: "01",
    icon: Search,
    title: "Dig",
    desc: "We get into the weeds — audience, market, the stuff your competitors wish you wouldn't notice. No guessing, just receipts.",
    bg: "bg-lime",
  },
  {
    n: "02",
    icon: Lightbulb,
    title: "Decode",
    desc: "Strategy time. Positioning, messaging, the one big idea that makes your brand impossible to confuse with anyone else.",
    bg: "bg-magenta text-cream",
  },
  {
    n: "03",
    icon: PenTool,
    title: "Design",
    desc: "Identity, content, campaigns. The visual world your brand lives in — built to stop the scroll and start the saves.",
    bg: "bg-grape text-cream",
  },
  {
    n: "04",
    icon: Rocket,
    title: "Deploy",
    desc: "Always-on social, paid amplification, community. We ship it, watch it, learn from it, and make the next round sharper.",
    bg: "bg-cream",
  },
];

export function Process() {
  return (
    <section className="relative bg-cream py-20 md:py-32 border-t-2 border-ink">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-coral animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-ink/80">
                How the work gets made
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight">
              Four steps,
              <br />
              <span className="text-outline">zero filler</span>.
            </h2>
          </div>
          <p className="max-w-sm text-ink/80 text-base md:text-lg leading-relaxed">
            No 90-slide pitch decks. No vague &ldquo;discover&rdquo; phases that
            take three months. Just a tight loop that gets your brand out into
            the world, fast.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.06 * i, type: "spring", damping: 18 }}
                className={`group relative border-2 border-ink p-6 md:p-7 tilt ${s.bg} flex flex-col min-h-[320px]`
              >
                <div className="flex items-start justify-between mb-8">
                  <span className="font-display text-5xl md:text-6xl font-extrabold leading-none opacity-30">
                    {s.n}
                  </span>
                  <div className="w-11 h-11 border-2 border-current flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight leading-none mb-3">
                  {s.title}
                </h3>
                <p className="text-sm md:text-base leading-relaxed opacity-90">
                  {s.desc}
                </p>
                {/* Arrow connector (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-5 top-1/2 -translate-y-1/2 z-10 font-display text-2xl text-ink">
                    →
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center"
        >
          <span className="font-mono text-xs md:text-[11px] uppercase tracking-widest text-ink/80">
            Average project: 2–6 weeks · not 6 months
          </span>
          <a
            href="#contact"
            className="font-mono text-xs md:text-[11px] uppercase tracking-widest bg-ink text-cream px-5 py-3 min-h-[44px] flex items-center hover:bg-magenta transition-colors rounded-sm"
          >
            Start now →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
