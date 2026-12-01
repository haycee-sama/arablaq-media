"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote, ArrowUpRight } from "lucide-react";

export function Founder() {
  return (
    <section
      id="story"
      className="relative bg-cream py-20 md:py-32 border-b-2 border-ink"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Left: founder card with REAL CEO portrait */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="relative border-2 border-ink bg-grape text-cream shadow-brutal overflow-hidden">
              {/* CEO portrait — full-bleed top */}
              <div className="relative aspect-square w-full overflow-hidden img-grain">
                <Image
                  src="/ceo-portrait.png"
                  alt="Arablaq Media Founder & CEO"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                  priority
                />
                {/* Gradient fade into the card */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-grape to-transparent" />
                {/* Quote badge */}
                <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-lime border-2 border-ink flex items-center justify-center shadow-brutal">
                  <Quote className="w-5 h-5 text-ink" />
                </div>
                {/* Role tag */}
                <div className="absolute top-4 left-4">
                  <span className="font-mono text-xs md:text-[9px] uppercase tracking-widest bg-cream text-ink px-2 py-1 border border-ink">
                    The founder
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 md:p-7">
                <div className="mb-4">
                  <div className="font-display text-3xl md:text-4xl font-extrabold uppercase leading-none">
                    Arablaq
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-lime mt-1">
                    Founder &amp; Creative Lead
                  </div>
                </div>

                <p className="text-base md:text-lg leading-relaxed text-cream/90">
                  Started as a student with a passion for creative work. Twenty-six
                  stories later, still building — bricks by bricks. The journey
                  hasn&apos;t been easy, but it&apos;s been honest.
                </p>

                {/* Stats */}
                <div className="mt-6 pt-6 border-t border-cream/20 grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="font-display text-3xl md:text-4xl font-extrabold text-lime">
                      79
                    </div>
                    <div className="font-mono text-xs md:text-[9px] uppercase tracking-widest text-cream/90 mt-1">
                      IG posts
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl md:text-4xl font-extrabold text-lime">
                      208
                    </div>
                    <div className="font-mono text-xs md:text-[9px] uppercase tracking-widest text-cream/90 mt-1">
                      Followers
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl md:text-4xl font-extrabold text-lime">
                      1
                    </div>
                    <div className="font-mono text-xs md:text-[9px] uppercase tracking-widest text-cream/90 mt-1">
                      Mission
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="https://www.instagram.com/arablaq_media/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs md:text-[10px] uppercase tracking-widest bg-lime text-ink px-4 py-3 min-h-[44px] hover:bg-cream transition-colors w-full justify-center"
                >
                  Follow the journey
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: long-form story */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-magenta animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-ink/80">
                The story so far
              </span>
            </div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] tracking-tight"
            >
              Twenty-six
              <br />
              stories.
              <br />
              <span className="text-outline">One journey.</span>
            </motion.h2>

            <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-ink/80">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
              >
                Arablaq Media didn&apos;t start in a boardroom. It started as a
                student with a passion for creative work — and a refusal to make
                brands that blend in. We&apos;re the brand designer behind{" "}
                <span className="font-semibold text-ink">Erif Graphics</span>{" "}
                with a bigger mission: turn ideas, stories and culture into work
                people remember.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.08 }}
              >
                We blend strategy, creativity &amp; culture — not as buzzwords,
                but as the actual operating system. Strategy without creativity
                is a deck nobody opens. Creativity without strategy is a vibe
                nobody buys. We do both, on time, and we don&apos;t pretend
                otherwise.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.16 }}
              >
                Lowkey, the journey hasn&apos;t been easy. But Arablaq Media is
                growing — bricks by bricks, consistently. If you&apos;re a brand
                ready to grow, you&apos;re in the right place.
              </motion.p>
            </div>

            {/* Pull quote */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.2 }}
              className="mt-10 border-l-4 border-magenta pl-5"
            >
              <p className="font-display text-2xl md:text-3xl font-bold uppercase leading-tight tracking-tight">
                &ldquo;If that makes us terrible at blending into the
                background, we&apos;ll take the 5 stars.&rdquo;
              </p>
            </motion.blockquote>

            {/* Timeline chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.24 }}
              className="mt-8 flex flex-wrap gap-2"
            >
              {[
                "Started as a student",
                "Erif Graphics",
                "Arablaq Media",
                "26 stories",
                "Bricks by bricks",
              ].map((chip) => (
                <span
                  key={chip}
                  className="font-mono text-[10px] uppercase tracking-widest border-2 border-ink px-3 py-1.5 hover:bg-lime transition-colors cursor-default"
                >
                  {chip}
                </span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
