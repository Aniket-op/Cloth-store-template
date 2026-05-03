import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { APP_CONFIG } from "@/config/app.config";

/**
 * AssociatesSection — Infinite-scroll partner logos strip.
 *
 * HOW TO ADD REAL LOGOS:
 *   1. Import your logo images at the top of this file.
 *   2. Replace the `associates` array items with { label, img } objects.
 *   3. Render <img src={item.img} /> instead of the text placeholder below.
 *
 * Current mode: text placeholder tiles (no images needed to deploy).
 */

// ── Demo associate placeholder data ──────────────────────────────────────────
// Replace these with real brand names and logo imports when rebranding.
const associates = Array.from({ length: APP_CONFIG.associates.count }, (_, i) => ({
  label: `Brand Partner ${String.fromCharCode(65 + i)}`, // "Brand Partner A", "B", …
}));

const AssociatesSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="w-full py-4 sm:py-6 lg:py-8 bg-[#FAF9F6] dark:bg-zinc-900 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-14">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-3"
        >
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground dark:text-zinc-400 font-semibold mb-2">
            {APP_CONFIG.associates.sectionLabel}
          </p>
          <h2 className="text-center font-display font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-foreground dark:text-white">
            {APP_CONFIG.associates.sectionTitle}
          </h2>
          <div className="h-[2px] bg-[hsl(38,60%,50%)] w-14 mt-3 mx-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-center max-w-3xl mx-auto mb-6"
        >
          <p className="text-muted-medium dark:text-zinc-300 leading-relaxed text-justify">
            {APP_CONFIG.associates.description}
          </p>
        </motion.div>
      </div>

      {/* Infinite Carousel */}
      <div className="relative w-full flex overflow-hidden before:absolute before:left-0 before:top-0 before:z-10 before:h-full before:w-24 before:bg-gradient-to-r before:from-[#FAF9F6] dark:before:from-[hsl(220,18%,8%)] before:to-transparent before:content-[''] after:absolute after:right-0 after:top-0 after:z-10 after:h-full after:w-24 after:bg-gradient-to-l after:from-[#FAF9F6] dark:after:from-[hsl(220,18%,8%)] after:to-transparent after:content-['']">
        {/* Two sets for seamless loop */}
        <div className="flex w-max animate-scroll gap-6 sm:gap-10 lg:gap-14 px-4 hover:[animation-play-state:paused]">
          {[...associates, ...associates].map((item, index) => (
            <div
              key={index}
              className="group flex flex-col justify-center items-center w-[140px] sm:w-[180px] md:w-[220px] h-[90px] sm:h-[110px] rounded-lg bg-white dark:bg-zinc-800/80 border border-border/60 overflow-hidden shrink-0 cardboard-shadow-flat transition-all duration-300"
            >
              {/* ── PLACEHOLDER: replace with <img src={item.img} /> when ready ── */}
              <span className="text-[11px] sm:text-[13px] font-semibold text-foreground/60 dark:text-zinc-400 tracking-wide text-center px-3">
                {item.label}
              </span>
              <span className="text-[9px] text-muted-foreground mt-1 uppercase tracking-[0.2em]">
                Logo
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AssociatesSection;
