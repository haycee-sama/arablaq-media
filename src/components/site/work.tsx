"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Instagram } from "lucide-react";
import { useState } from "react";

type Project = {
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  href: string;
  className: string;
  accent: string;
};

const projects: Project[] = [
  {
    title: "Peak Milk, reimagined",
    client: "Spec concept · @peak_milk",
    category: "Campaign concept",
    year: "Nov 2025",
    image: "/instagram/post-peak-milk.jpg",
    href: "https://www.instagram.com/p/DfzUeRKiJCy/",
    className: "md:col-span-2 md:row-span-2",
    accent: "bg-coral",
  },
  {
    title: "Find your fit",
    client: "Arablaq Media",
    category: "Social carousel",
    year: "Nov 2025",
    image: "/instagram/post-finding-fit.jpg",
    href: "https://www.instagram.com/p/DfjpLsTouPA/",
    className: "md:col-span-2",
    accent: "bg-lime",
  },
  {
    title: "Let's Not Talk — Ep. 01",
    client: "Arablaq Originals",
    category: "YouTube series",
    year: "Nov 2025",
    image: "/instagram/post-lets-not-talk.jpg",
    href: "https://www.youtube.com/@ArablaqMedia",
    className: "md:col-span-2",
    accent: "bg-magenta",
  },
  {
    title: "Your brand has a story",
    client: "Origin story",
    category: "Brand film post",
    year: "Aug 2025",
    image: "/instagram/post-origin-story.jpg",
    href: "https://www.instagram.com/p/DWEUISGiJ21/",
    className: "md:col-span-2",
    accent: "bg-grape",
  },
  {
    title: "Twenty-six stories",
    client: "Founder letter",
    category: "Long-form post",
    year: "2025",
    image: "/instagram/post-twenty-six.jpg",
    href: "https://www.instagram.com/p/DgNYLs9gL8Z/",
    className: "md:col-span-2",
    accent: "bg-ink",
  },
  {
    title: "Bold strategy, on time",
    client: "Agency POV",
    category: "Manifesto post",
    year: "Oct 2025",
    image: "/instagram/post-bold-strategy.jpg",
    href: "https://www.instagram.com/p/Dc--EmliPQ7/",
    className: "md:col-span-2",
    accent: "bg-lime",
  },
];

export function Work() {
  return (
    <section id="work" className="relative bg-cream py-20 md:py-32">
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-grape animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-ink/80">
                Selected work · receipts
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight">
              Things we
              <br />
              actually{" "}
              <span className="relative inline-block">
                <span className="relative z-10">shipped</span>
                <span className="absolute inset-x-0 bottom-2 md:bottom-3 h-4 md:h-6 bg-magenta -z-0" />
              </span>
              .
            </h2>
          </div>
          <a
            href="https://www.instagram.com/arablaq_media/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest border-2 border-ink px-5 py-3 min-h-[44px] hover:bg-ink hover:text-cream transition-colors rounded-sm w-fit"
          >
            <Instagram className="w-4 h-4" />
            See all posts
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="grid md:grid-cols-6 auto-rows-[minmax(240px,1fr)] gap-4 md:gap-5">
          {projects.map((p, i) => (
            <WorkTile key={p.title} project={p} index={i} />
          ))}
        </div>

        <p className="mt-6 font-mono text-xs md:text-[11px] uppercase tracking-widest text-ink/70 text-center">
          Real posts from @arablaq_media · tap any tile to view on Instagram →
        </p>
      </div>
    </section>
  );
}

function WorkTile({ project: p, index: i }: { project: Project; index: number }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.a
      href={p.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${p.title} — ${p.client}. View on Instagram.`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: 0.04 * i, type: "spring", damping: 18 }}
      className={`group relative border-2 border-ink overflow-hidden tilt bg-ink ${p.className} focus:z-10`}
    >
      {!loaded && (
        <div className="absolute inset-0 img-placeholder z-0" aria-hidden="true" />
      )}
      <div className="absolute inset-0 img-zoom">
        <Image
          src={p.image}
          alt={`${p.title} — ${p.client}`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />

      <div className="absolute top-3 left-3 z-10">
        <span className={`font-mono text-xs md:text-[10px] uppercase tracking-widest text-ink px-2 py-1 ${p.accent}`}>
          {p.category}
        </span>
      </div>

      <div className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-cream/90 flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
        <ArrowUpRight className="w-4 h-4 text-ink" />
      </div>

      <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 z-10 text-cream">
        <div className="font-mono text-xs md:text-[10px] uppercase tracking-widest text-lime mb-1">
          {p.year}
        </div>
        <h3 className="font-display text-xl md:text-2xl lg:text-3xl font-extrabold uppercase leading-tight">
          {p.title}
        </h3>
        <p className="font-mono text-xs md:text-[11px] text-cream/85 mt-1">
          {p.client}
        </p>
      </div>
    </motion.a>
  );
}
