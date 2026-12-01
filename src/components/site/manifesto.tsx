"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    k: "Strategy",
    v: "We start with the why. Audience, market, positioning — the boring stuff that makes the cool stuff actually work.",
  },
  {
    k: "Creativity",
    v: "Identity, design, art direction. We make things look undeniable. Then we make sure they say something true.",
  },
  {
    k: "Culture",
    v: "Brands don't live in decks. They live in feeds, group chats, and side conversations. We build for the culture you're actually trying to reach.",
  },
];

export function Manifesto() {
  return (
    <section className="relative bg-cream py-20 md:py-32 border-y-2 border-ink">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16">
          {/* Sticky left label */}
          <div className="md:col-span-4">
            <div className="md:sticky md:top-28">
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-magenta animate-blink" />
                <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-ink/80">
                  The manifesto
                </span>
              </div>
              <h2 className="font-display text-4xl md:text-6xl font-extrabold uppercase leading-[0.9] tracking-tight">
                We don&apos;t
                <br />
                do beige.
              </h2>
              <p className="mt-5 text-ink/80 text-base leading-relaxed max-w-sm">
                The internet is loud. Most brands are whispering into a tornado.
                We help you stop whispering.
              </p>
            </div>
          </div>

          {/* Right: pillars + big quote */}
          <div className="md:col-span-8">
            <motion.blockquote
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="font-display text-3xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight"
            >
              &ldquo;We turn brand visions into{" "}
              <span className="relative inline-block">
                <span className="relative z-10">scroll-stopping</span>
                <span className="absolute inset-x-0 bottom-1 md:bottom-2 h-3 md:h-4 bg-lime -z-0" />
              </span>{" "}
              content &amp; growth-driven strategies.&rdquo;
            </motion.blockquote>

            <div className="mt-12 md:mt-16 flex flex-col gap-px border-2 border-ink">
              {pillars.map((p, i) => (
                <motion.div
                  key={p.k}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.08 }}
                  className="grid md:grid-cols-12 gap-4 md:gap-6 p-6 md:p-8 bg-cream odd:bg-cream even:bg-cream/60"
                >
                  <div className="md:col-span-4">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-magenta">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight">
                        {p.k}
                      </h3>
                    </div>
                  </div>
                  <p className="md:col-span-8 text-base md:text-lg leading-relaxed text-ink/80">
                    {p.v}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
