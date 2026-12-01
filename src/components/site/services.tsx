"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Palette,
  Megaphone,
  PenTool,
  Hash,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Compass,
    name: "Brand Strategy",
    tag: "01 / the foundation",
    desc: "Positioning, messaging, audience, identity systems. We figure out why your brand matters before anyone else does.",
    points: ["Positioning", "Naming", "Messaging", "Audience mapping"],
    className: "md:col-span-2 md:row-span-2 bg-lime text-ink",
    iconBg: "bg-ink text-cream",
  },
  {
    icon: Palette,
    name: "Creative",
    tag: "02 / the look",
    desc: "Visual identity, content design, campaign art direction. Scroll-stoppers only.",
    points: ["Identity design", "Content design", "Art direction"],
    className: "md:col-span-2 bg-cream text-ink",
    iconBg: "bg-magenta text-cream",
  },
  {
    icon: Megaphone,
    name: "Social",
    tag: "03 / the noise",
    desc: "Always-on social, community, paid amplification. We make people care, then share.",
    points: ["Social mgmt", "Community", "Paid amplification"],
    className: "md:col-span-2 bg-grape text-cream",
    iconBg: "bg-lime text-ink",
  },
];

const miniServices = [
  { icon: PenTool, label: "Content design" },
  { icon: Hash, label: "Hashtag strategy" },
  { icon: Lightbulb, label: "Campaign concepts" },
];

export function Services() {
  return (
    <section id="services" className="relative bg-ink text-cream py-20 md:py-32 dark-texture">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-lime animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-cream/85">
                What we actually do
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: 0.05 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight"
            >
              Three things,
              <br />
              <span className="text-outline-cream">done properly</span>.
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: 0.15 }}
            className="max-w-sm text-cream/85 text-base md:text-lg leading-relaxed"
          >
            Most agencies sell everything and master nothing. We picked three
            lanes and went stupid deep. That&apos;s the whole pitch.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-4 md:grid-rows-2 gap-4 md:gap-5 auto-rows-[minmax(260px,auto)]">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.05 * i, type: "spring", damping: 18 }}
                className={`group relative border-2 border-ink p-6 md:p-8 flex flex-col justify-between lift tilt ${s.className}`}
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 md:w-14 md:h-14 border-2 border-ink ${s.iconBg}`}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <span className="font-mono text-xs md:text-[11px] uppercase tracking-widest opacity-85">
                    {s.tag}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight leading-none">
                    {s.name}
                  </h3>
                  <p className="mt-3 text-sm md:text-base leading-relaxed opacity-95 max-w-md">
                    {s.desc}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <li
                        key={p}
                        className="font-mono text-xs md:text-[11px] uppercase tracking-widest border border-current px-2.5 py-1 rounded-full"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.article>
            );
          })}

          {miniServices.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="border-2 border-cream/30 p-5 flex flex-col justify-between hover:border-lime hover:bg-cream/5 transition-colors"
              >
                <Icon className="w-6 h-6 text-lime" />
                <span className="font-display text-xl md:text-2xl font-bold uppercase mt-6 leading-tight">
                  {m.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
