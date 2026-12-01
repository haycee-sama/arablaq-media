"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Youtube, MessageCircle } from "lucide-react";

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    handle: "+234 707 059 3703",
    href: "https://wa.me/2347070593703?text=Hi%20Arablaq!%20I%27d%20love%20to%20start%20a%20project%20with%20you.",
    bg: "bg-lime",
  },
  {
    icon: Instagram,
    label: "Instagram",
    handle: "@arablaq_media",
    href: "https://www.instagram.com/arablaq_media/",
    bg: "bg-magenta text-cream",
  },
  {
    icon: Youtube,
    label: "YouTube",
    handle: "@ArablaqMedia",
    href: "https://www.youtube.com/@ArablaqMedia",
    bg: "bg-grape text-cream",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative bg-cream py-20 md:py-32 border-t-2 border-ink overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        {/* Big CTA */}
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-magenta animate-blink" />
            <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-ink/80">
              Let&apos;s create something remarkable
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.05 }}
            className="font-display text-[11.5vw] sm:text-6xl md:text-8xl lg:text-[9rem] font-extrabold uppercase leading-[0.85] tracking-tight"
          >
            Ready to be
            <br />
            <span className="relative inline-block">
              <span className="relative z-10 text-cream">impossible</span>
              <span className="absolute inset-0 bg-ink -rotate-1 z-0" />
              <span className="absolute inset-x-0 -inset-y-1 bg-lime -z-10 rotate-1 sm:-inset-x-2" />
            </span>
            <br />
            to ignore?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.15 }}
            className="mt-8 text-lg md:text-xl text-ink/80 max-w-2xl mx-auto leading-relaxed"
          >
            Slide into the DMs, the WhatsApp, the inbox — wherever you live. We
            reply fast and we don&apos;t ghost.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.25 }}
            className="mt-10 flex flex-col sm:flex-row gap-3 justify-center"
          >
            <a
              href="https://wa.me/2347070593703?text=Hi%20Arablaq!%20I%27d%20love%20to%20start%20a%20project%20with%20you."
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-ink text-cream font-mono text-sm uppercase tracking-widest px-8 py-5 min-h-[52px] hover:bg-magenta transition-colors rounded-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Start a project →
            </a>
            <a
              href="https://www.instagram.com/arablaq_media/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border-2 border-ink font-mono text-sm uppercase tracking-widest px-8 py-5 min-h-[52px] hover:bg-lime transition-colors rounded-sm"
            >
              <Instagram className="w-5 h-5" />
              DM us first
            </a>
          </motion.div>
        </div>

        {/* Channels grid */}
        <div className="mt-16 md:mt-24 grid sm:grid-cols-3 gap-4 md:gap-5">
          {channels.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.08 * i, type: "spring", damping: 16 }}
                className={`group relative border-2 border-ink p-6 md:p-8 tilt ${c.bg} flex flex-col justify-between min-h-[180px]`}
              >
                <div className="flex items-start justify-between">
                  <Icon className="w-8 h-8" />
                  <ArrowUpRight className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <div>
                  <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest opacity-85 mb-1">
                    {c.label}
                  </div>
                  <div className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight">
                    {c.handle}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
