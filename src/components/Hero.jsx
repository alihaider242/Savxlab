import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

// ਆਪਣੀ ਵੇਵ (Wave) ਇਮੇਜ ਦਾ ਸਹੀ ਪਾਥ ਇੱਥੇ ਸੈੱਟ ਕਰੋ
import heroLight from "../assets/images/herolight.webp";

const brands = [
  "Lamipak®",
  "Zebra™",
  "TechWave®",
  "OrbitData®",
  "Nexora®",
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: SMOOTH_EASE,
    },
  },
};

const brandContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const brandItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: SMOOTH_EASE,
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-10 md:pt-16 pb-12 font-['Inter',sans-serif]"
    >
      {/* ਮੁੱਖ ਕੰਟੈਂਟ */}
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-3 sm:px-5 text-center flex flex-col items-center"
      >
        {/* ਟੌਪ ਬੈਜ - SM ਉੱਤੇ ਵੀ ਇੱਕ ਹੀ ਲਾਈਨ ਵਿੱਚ */}
        <motion.div
          variants={fadeUpItem}
          className="inline-flex items-center justify-center px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full border border-white/15 bg-white/5 mb-5 sm:mb-6 md:mb-8 max-w-full"
        >
          <span className="whitespace-nowrap text-[7.5px] sm:text-[10px] md:text-xs font-semibold tracking-[0.06em] sm:tracking-[0.15em] text-gray-300 uppercase">
            B2B Growth • Data Intelligence • Lead Generation
          </span>
        </motion.div>

        {/* ਮੁੱਖ ਹੈਡਿੰਗ - 3 ਲਾਈਨਾਂ ਵਿੱਚ */}
        <motion.h1
          variants={fadeUpItem}
          className="text-[22px] sm:text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.18] sm:leading-[1.15] text-white font-['Inter',sans-serif]"
        >
          <span className="block whitespace-nowrap">Turn Data Into Decisions.</span>
          <span className="block whitespace-nowrap">Turn Decisions Into</span>
          <span className="block text-[#f59e0b]">Growth.</span>
        </motion.h1>

        {/* ਦੋ ਬਟਨ - SM ਉੱਤੇ ਅਲੱਗ-ਅਲੱਗ ਲਾਈਨ ਤੇ ਘੱਟ ਚੌੜਾਈ */}
        <motion.div
          variants={fadeUpItem}
          className="mt-7 sm:mt-8 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto"
        >
          <motion.a
            href="#call"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            className="w-[245px] max-w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-[10.5px] sm:text-xs md:text-sm tracking-wide sm:tracking-wider uppercase px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full transition-colors shadow-[0_0_25px_rgba(245,158,11,0.35)]"
          >
            Book a Strategy Call
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </motion.a>

          <motion.a
            href="#services"
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: SMOOTH_EASE }}
            className="w-[245px] max-w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-transparent hover:bg-[#f59e0b]/10 text-white border border-[#f59e0b]/60 font-semibold text-[10.5px] sm:text-xs md:text-sm tracking-wide sm:tracking-wider uppercase px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-full transition-colors"
          >
            Explore Our Services
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* ਬਟਨਾਂ ਦੇ ਥੱਲੇ ਵੇਵ ਇਮੇਜ (Hero Light) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.25, ease: SMOOTH_EASE }}
        className="relative z-0 w-full -mt-4 sm:-mt-8 md:-mt-12 pointer-events-none select-none"
      >
        <img
          src={heroLight}
          alt="Hero Light Wave"
          className="w-full h-auto max-h-[260px] object-cover object-center"
        />
      </motion.div>

      {/* ਥੱਲੇ ਬ੍ਰਾਂਡਜ਼ ਸੈਕਸ਼ਨ */}
      <motion.div
        variants={brandContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
        className="relative z-10 max-w-6xl mx-auto px-5 mt-6 md:mt-10 text-center"
      >
        <motion.p
          variants={brandItem}
          className="text-[10px] sm:text-xs font-medium tracking-[0.2em] text-gray-400 uppercase mb-6"
        >
          Trusted by businesses that value performance
        </motion.p>

        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:gap-x-10">
          {brands.map((brand, index) => (
            <React.Fragment key={brand}>
              <motion.span
                variants={brandItem}
                whileHover={{ y: -2, color: "#ffffff" }}
                transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                className="text-base sm:text-lg md:text-xl font-bold text-white/90 tracking-tight cursor-default"
              >
                {brand}
              </motion.span>
              {index !== brands.length - 1 && (
                <span className="hidden md:inline-block h-5 w-[1px] bg-white/15" />
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </section>
  );
}