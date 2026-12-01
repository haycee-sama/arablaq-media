"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Intro() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("arablaq-intro-seen")) {
      const t = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(t);
    }
    const start = performance.now();
    const dur = 1800;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          sessionStorage.setItem("arablaq-intro-seen", "1");
          setDone(true);
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4 } }}
          className="fixed inset-0 z-[100] bg-ink text-cream flex flex-col"
        >
          <motion.div
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
            className="flex-1 flex flex-col"
          >
            <div className="flex items-center justify-between px-4 md:px-8 py-5 border-b-2 border-cream/20">
              <img
                src="/arablaq-logo.svg"
                alt="Arablaq Media logo"
                className="h-10 w-auto object-contain invert brightness-200"
              />
              <span className="font-mono text-[10px] uppercase tracking-widest text-cream/60">
                Loading the vibes
              </span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1, type: "spring", damping: 14 }}
                className="mb-8"
              >
                <img
                  src="/arablaq-logo.svg"
                  alt="Arablaq Media logo"
                  className="h-20 md:h-24 w-auto object-contain invert brightness-200"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="font-mono text-[11px] uppercase tracking-[0.3em] text-cream/50 mb-4"
              >
                Building brands impossible to ignore
              </motion.div>
              <div className="font-display font-extrabold leading-none tracking-tighter text-[28vw] md:text-[20vw]">
                {count}
                <span className="text-magenta">%</span>
              </div>
              <div className="mt-6 w-full max-w-md h-1 bg-cream/10 overflow-hidden">
                <motion.div
                  className="h-full bg-lime"
                  style={{ width: `${count}%` }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between px-4 md:px-8 py-5 border-t-2 border-cream/20 font-mono text-[10px] uppercase tracking-widest text-cream/60">
              <span>Strategy · Creative · Social</span>
              <span>Nigeria → Worldwide</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
