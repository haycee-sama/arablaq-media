"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Play, Youtube, ArrowUpRight } from "lucide-react";

export function Watch() {
  return (
    <section
      id="watch"
      className="relative bg-ink text-cream py-20 md:py-32 border-y-2 border-ink dark-texture"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-magenta animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-cream/85">
                Watch · Episode 01 is out
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-extrabold uppercase leading-[0.9] tracking-tight">
              Let&apos;s Not
              <br />
              <span className="text-magenta">Talk</span>
              <span className="text-lime">.</span>
            </h2>
            <p className="mt-6 text-cream/85 text-base md:text-lg leading-relaxed max-w-md">
              We said &ldquo;let&apos;s not talk.&rdquo; Then we talked. A lot.
              The opinions were loud, the takes were spicier, and the timeline
              wasn&apos;t ready. Episode 01 is officially out on YouTube — go
              see for yourself.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="https://www.youtube.com/@ArablaqMedia"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-magenta text-cream font-mono text-xs uppercase tracking-widest px-6 py-4 hover:bg-lime hover:text-ink transition-colors rounded-sm lift"
              >
                <Youtube className="w-4 h-4" />
                Watch on YouTube
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://www.instagram.com/arablaq_media/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-cream font-mono text-xs uppercase tracking-widest px-6 py-4 hover:bg-lime hover:text-ink hover:border-lime transition-colors rounded-sm"
              >
                Behind the scenes
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="border border-cream/30 p-3">
                <div className="font-display text-2xl md:text-3xl font-extrabold text-lime">Ep.01</div>
                <div className="font-mono text-xs md:text-[9px] uppercase tracking-widest text-cream/80 mt-1">Now live</div>
              </div>
              <div className="border border-cream/30 p-3">
                <div className="font-display text-2xl md:text-3xl font-extrabold text-lime">111+</div>
                <div className="font-mono text-xs md:text-[9px] uppercase tracking-widest text-cream/80 mt-1">Views</div>
              </div>
              <div className="border border-cream/30 p-3">
                <div className="font-display text-2xl md:text-3xl font-extrabold text-lime">S1</div>
                <div className="font-mono text-xs md:text-[9px] uppercase tracking-widest text-cream/80 mt-1">More coming</div>
              </div>
            </div>
          </div>

          <motion.a
            href="https://www.youtube.com/@ArablaqMedia"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", damping: 18 }}
            className="lg:col-span-7 group relative block aspect-video w-full border-2 border-cream overflow-hidden"
          >
            <div className="absolute inset-0">
              <Image
                src="/instagram/post-lets-not-talk.jpg"
                alt="Let's Not Talk — Episode 01 by Arablaq Media"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
            <div className="absolute inset-0 bg-gradient-to-br from-grape/30 via-transparent to-magenta/30" />
            <div className="absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_3px,rgba(0,0,0,0.12)_3px,rgba(0,0,0,0.12)_4px)] opacity-30" />

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <span className="font-display text-[18vw] md:text-[10vw] font-extrabold uppercase text-cream/10 leading-none tracking-tighter">
                EP.01
              </span>
            </div>

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full border-2 border-cream/40 animate-ping" />
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-cream text-ink flex items-center justify-center group-hover:bg-lime transition-colors shadow-brutal">
                  <Play className="w-8 h-8 ml-1 fill-current" />
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 bg-gradient-to-t from-ink to-transparent flex items-end justify-between">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-lime mb-1">
                  Arablaq Originals · S1 · E1
                </div>
                <div className="font-display text-xl md:text-2xl font-extrabold uppercase text-cream leading-tight">
                  Let&apos;s Not Talk — the timeline wasn&apos;t ready
                </div>
              </div>
              <div className="hidden sm:flex flex-col items-end font-mono text-xs md:text-[10px] uppercase tracking-widest text-cream/85">
                <span>▶ Play</span>
                <span>9 days ago</span>
              </div>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
