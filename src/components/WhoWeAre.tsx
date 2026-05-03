import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import legacyImg from "@/assets/Our-Legacy-1.png";
import { APP_CONFIG } from "@/config/app.config";

/**
 * WhoWeAre — Homepage brand introduction section.
 * Customize the text in src/config/app.config.ts → about.*
 */
const WhoWeAre = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      id="who-we-are"
      className="w-full pt-6 sm:pt-10 md:pt-14 pb-4 sm:pb-6 md:pb-8 bg-background dark:bg-zinc-900 transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 items-center">
        {/* Left — Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative group w-full cardboard-shadow-right"
        >
          <div className="relative overflow-hidden rounded-lg">
            <img
              src={legacyImg}
              alt={`${APP_CONFIG.name} Brand Story`}
              className="w-full h-[80vh] object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            {/* Accent border */}
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-lg pointer-events-none" />
          </div>

          {/* Decorative accent line */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -left-2 sm:-left-3 lg:-left-4 top-8 bottom-8 w-[3px] bg-[hsl(38,60%,50%)] glow-accent-shadow origin-top rounded-full z-10"
          />
        </motion.div>

        {/* Right — Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="pl-0 md:pl-12 lg:pl-16 pt-8 md:pt-0"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground dark:text-zinc-400 font-semibold mb-5"
          >
            Our Story
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="font-display font-bold leading-tight tracking-tight text-foreground dark:text-white mb-2"
          >
            Who We Are
          </motion.h2>

          {/* Animated underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="h-[2px] bg-[hsl(38,60%,50%)] w-16 origin-left mb-5"
          />

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="space-y-5 text-justify"
          >
            <p className="text-muted-medium dark:text-zinc-300">
              {APP_CONFIG.about.brandDescription}
            </p>
            <p className="text-muted-medium dark:text-zinc-300">
              {APP_CONFIG.about.brandParagraph2}
            </p>
            <p className="text-muted-medium dark:text-zinc-300">
              {APP_CONFIG.about.brandParagraph3}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-6 flex items-center gap-6"
          >
            <Link
              to="/about"
              className="group inline-flex items-center gap-3 bg-foreground dark:bg-white text-background dark:text-black px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:opacity-85 transition-all duration-300 rounded-md"
            >
              Know More
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhoWeAre;
