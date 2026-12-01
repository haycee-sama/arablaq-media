"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Bold strategy, story-driven messaging, and actual results — on time. They make brands impossible to ignore.",
    name: "The verdict",
    role: "5-star review",
    rotate: "-2deg",
    bg: "bg-lime text-ink",
  },
  {
    quote:
      "We blend strategy, creativity & culture. Most agencies pick one. Arablaq does all three properly.",
    name: "Client POV",
    role: "Brand partner",
    rotate: "1.5deg",
    bg: "bg-magenta text-cream",
  },
  {
    quote:
      "In a market where everyone is competing for attention, your brand needs a reason to stand out. That's them.",
    name: "Finding your fit",
    role: "Carousel series",
    rotate: "-1deg",
    bg: "bg-cream text-ink",
  },
  {
    quote:
      "Started as a student with a passion. Now turning ideas, stories & culture into work people remember.",
    name: "Founder letter",
    role: "Twenty-six stories",
    rotate: "2deg",
    bg: "bg-grape text-cream",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-ink text-cream py-20 md:py-28 overflow-hidden dark-texture">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-lime animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-cream/85">
                Word on the timeline
              </span>
            </div>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold uppercase leading-[0.95] tracking-tight">
              Receipts &gt;
              <br />
              <span className="text-outline-cream">promises</span>.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-lime fill-lime"
                />
              ))}
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-cream/85">
              5 stars · we&apos;ll take &apos;em
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.06 * i, type: "spring", damping: 16 }}
              whileHover={{ rotate: 0, scale: 1.03 }}
              style={{ rotate: t.rotate }}
              className={`relative border-2 border-ink p-5 md:p-6 tilt ${t.bg}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-3.5 h-3.5 ${
                      t.bg.includes("text-cream")
                        ? "text-lime fill-lime"
                        : "text-ink fill-ink"
                    }`}
                  />
                ))}
              </div>
              <blockquote className="font-display text-lg md:text-xl font-bold uppercase leading-tight tracking-tight">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 pt-4 border-t-2 border-current/20">
                <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest opacity-85">
                  {t.name}
                </div>
                <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest opacity-80">
                  {t.role}
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
