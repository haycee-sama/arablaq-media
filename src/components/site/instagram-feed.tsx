"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Instagram, ArrowUpRight, Heart, MessageCircle, X } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";

type Post = {
  shortcode: string;
  image: string;
  caption: string;
  tag: string;
  likes: string;
  date: string;
};

const posts: Post[] = [
  {
    shortcode: "DfjpLsTouPA",
    image: "/instagram/post-finding-fit.jpg",
    caption: "Finding the right fit for your brand",
    tag: "Brand strategy",
    likes: "21",
    date: "Nov 10",
  },
  {
    shortcode: "DfzUeRKiJCy",
    image: "/instagram/post-peak-milk.jpg",
    caption: "What if Peak Milk gave us the brief?",
    tag: "Spec concept",
    likes: "21",
    date: "Nov 16",
  },
  {
    shortcode: "Dc--EmliPQ7",
    image: "/instagram/post-bold-strategy.jpg",
    caption: "Bold strategy, story-driven, on time",
    tag: "Manifesto",
    likes: "21",
    date: "Oct 2025",
  },
  {
    shortcode: "DWEUISGiJ21",
    image: "/instagram/post-origin-story.jpg",
    caption: "Your brand has a story worth telling",
    tag: "Origin story",
    likes: "21",
    date: "Aug 2025",
  },
];

export function InstagramFeed() {
  const [active, setActive] = useState<string | null>(null);
  const [triggerEl, setTriggerEl] = useState<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  const openModal = useCallback((shortcode: string, el: HTMLElement) => {
    setTriggerEl(el);
    setActive(shortcode);
  }, []);

  const closeModal = useCallback(() => {
    setActive(null);
    if (triggerEl) {
      triggerEl.focus();
    }
  }, [triggerEl]);

  useEffect(() => {
    if (!active) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll<HTMLElement>(
          'button, a, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";

    setTimeout(() => closeBtnRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [active, closeModal]);

  return (
    <section
      id="feed"
      className="relative bg-cream py-20 md:py-32 border-t-2 border-ink"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-magenta animate-blink" />
              <span className="font-mono text-xs md:text-[11px] uppercase tracking-[0.3em] text-ink/80">
                Live from the gram · @arablaq_media
              </span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-extrabold uppercase leading-[0.9] tracking-tight">
              The{" "}
              <span className="relative inline-block">
                <span className="relative z-10">feed</span>
                <span className="absolute -inset-x-1 -inset-y-1 bg-lime -z-0 -rotate-1" />
              </span>{" "}
              doesn&apos;t
              <br />
              lie.
            </h2>
          </div>
          <div className="flex flex-col gap-3 md:items-end">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-ink/80">
              <Instagram className="w-4 h-4" />
              <span>79 posts · 208 followers</span>
            </div>
            <a
              href="https://www.instagram.com/arablaq_media/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest bg-ink text-cream px-5 py-3 min-h-[44px] hover:bg-magenta transition-colors rounded-sm w-fit"
            >
              Follow @arablaq_media
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {posts.map((p, i) => (
            <PostCard key={p.shortcode} post={p} index={i} onOpen={openModal} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://www.instagram.com/arablaq_media/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest border-2 border-ink px-6 py-3 min-h-[44px] hover:bg-lime transition-colors rounded-sm"
          >
            <Instagram className="w-4 h-4" />
            + 75 more posts on the gram →
          </a>
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[80] bg-ink/80 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Instagram post preview"
          >
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-cream border-2 border-ink shadow-brutal-lg max-w-md w-full"
            >
              <div className="flex items-center justify-between p-3 border-b-2 border-ink">
                <div className="flex items-center gap-2">
                  <Instagram className="w-4 h-4" aria-hidden="true" />
                  <span className="font-mono text-xs md:text-[11px] uppercase tracking-widest">
                    @arablaq_media
                  </span>
                </div>
                <button
                  ref={closeBtnRef}
                  onClick={closeModal}
                  aria-label="Close Instagram post preview"
                  className="inline-flex items-center justify-center w-9 h-9 hover:bg-magenta hover:text-cream transition-colors rounded-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-square w-full bg-cream">
                <iframe
                  src={`https://www.instagram.com/p/${active}/embed/captioned/?cr=1&v=14`}
                  loading="lazy"
                  scrolling="no"
                  title={`Instagram post ${active}`}
                  className="w-full h-full"
                  style={{ border: 0 }}
                />
              </div>
              <div className="p-3 border-t-2 border-ink flex items-center justify-between gap-2">
                <span className="font-mono text-xs md:text-[11px] uppercase tracking-widest text-ink/80 flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" /> Tap to engage
                </span>
                <a
                  href={`https://www.instagram.com/p/${active}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs md:text-[11px] uppercase tracking-widest bg-ink text-cream px-3 py-2 min-h-[36px] flex items-center hover:bg-magenta transition-colors"
                >
                  Open on IG →
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function PostCard({
  post: p,
  index: i,
  onOpen,
}: {
  post: Post;
  index: number;
  onOpen: (shortcode: string, el: HTMLElement) => void;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.button
      onClick={(e) => onOpen(p.shortcode, e.currentTarget)}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: 0.06 * i, type: "spring", damping: 18 }}
      className="group relative border-2 border-ink bg-cream overflow-hidden tilt text-left min-h-[44px]"
      aria-label={`View Instagram post: ${p.caption}`}
    >
      {!loaded && (
        <div className="absolute aspect-[4/5] w-full img-placeholder z-0" aria-hidden="true" />
      )}
      <div className="relative aspect-[4/5] w-full overflow-hidden img-zoom img-grain">
        <Image
          src={p.image}
          alt={p.caption}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover"
          onLoad={() => setLoaded(true)}
        />
        <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/40 group-focus-visible:bg-ink/40 transition-colors flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity bg-lime text-ink font-mono text-xs md:text-[10px] uppercase tracking-widest px-3 py-2 border-2 border-ink">
            View post →
          </div>
        </div>
        <div className="absolute top-2 left-2">
          <span className="font-mono text-xs md:text-[9px] uppercase tracking-widest bg-cream text-ink px-2 py-1 border border-ink">
            {p.tag}
          </span>
        </div>
      </div>
      <div className="p-3 border-t-2 border-ink bg-cream">
        <p className="font-display text-sm md:text-base font-bold uppercase leading-tight tracking-tight line-clamp-2">
          {p.caption}
        </p>
        <div className="mt-2 flex items-center justify-between font-mono text-xs md:text-[10px] uppercase tracking-widest text-ink/80">
          <span className="flex items-center gap-1">
            <Heart className="w-3 h-3" aria-hidden="true" /> {p.likes}
          </span>
          <span>{p.date}</span>
        </div>
      </div>
    </motion.button>
  );
}
