import React from "react";
import { motion } from "framer-motion";
import { Layers, ArrowUpRight } from "lucide-react";

// ਆਪਣੀ ਸੱਜੇ ਪਾਸੇ ਵਾਲੀ ਮੁਕੰਮਲ ਇਮੇਜ ਦਾ ਨਾਮ/ਪਾਥ ਇੱਥੇ ਬਦਲੋ
import whoWeAreGraphic from "../assets/images/section4image.webp";
import upGrowthIcon from "../assets/up-growth-icon.png";
import targetExecutionIcon from "../assets/target-execution-icon.png";

const highlights = [
  {
    title: "Targeted Research",
    iconImage: upGrowthIcon,
  },
  {
    title: "Reliable Data",
    icon: Layers,
  },
  {
    title: "Measurable Growth",
    iconImage: targetExecutionIcon,
  },
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const VIEWPORT_CONFIG = {
  once: true,
  amount: "some",
};

const leftColumnVariants = {
  hidden: { opacity: 0, x: -36 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.72,
      ease: SMOOTH_EASE,
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

const leftItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.58,
      ease: SMOOTH_EASE,
    },
  },
};

const highlightsContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const highlightItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: SMOOTH_EASE,
    },
  },
};

const rightColumnVariants = {
  hidden: { opacity: 0, x: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 0.82,
      delay: 0.12,
      ease: SMOOTH_EASE,
    },
  },
};

export default function WhoWeAre() {
  return (
    <section
      id="about"
      className="w-full bg-black text-white py-14 sm:py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
        {/* ਖੱਬਾ ਹਿੱਸਾ: ਟੈਕਸਟ, ਫੀਚਰਜ਼ ਅਤੇ ਬਟਨ */}
        <motion.div
          variants={leftColumnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="lg:col-span-6 flex flex-col items-start text-left min-w-0"
        >
          <motion.span
            variants={leftItemVariants}
            className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#f59e0b] uppercase mb-3 sm:mb-4"
          >
            Who We Are
          </motion.span>

          {/* ਹੈਡਿੰਗ — ਸਾਈਜ਼ ਸੰਤੁਲਿਤ ਤਾਂ ਜੋ ਇਮੇਜ ਨਾਲ ਨਾ ਟਕਰਾਵੇ */}
          <motion.h2
            variants={leftItemVariants}
            className="text-[17px] sm:text-3xl md:text-3xl xl:text-[37px] font-extrabold tracking-tight leading-[1.15] text-white max-w-xl"
          >
            <span className="block">More Than Data. We’re Your</span>
            <span className="block">
              Partner in{" "}
              <span className="text-[#f59e0b]">Business Growth.</span>
            </span>
          </motion.h2>

          <motion.p
            variants={leftItemVariants}
            className="mt-5 text-[14px] sm:text-base text-gray-300/90 leading-relaxed max-w-lg"
          >
            We combine B2B research, data intelligence, and strategic lead
            generation to help businesses discover opportunities, build stronger
            pipelines, and connect with the people who matter.
          </motion.p>

          {/* ਤਿੰਨ ਫੀਚਰਜ਼ — ਆਈਕਨਾਂ ਉੱਤੇ ਹਲਕੀ ਲਹਿਰ ਵਾਲਾ ਹੋਵਰ */}
          <motion.div
            variants={highlightsContainerVariants}
            className="mt-7 sm:mt-8 w-full flex flex-wrap sm:flex-nowrap items-center gap-4 sm:gap-0"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.title}>
                  <motion.div
                    variants={highlightItemVariants}
                    className="flex items-center gap-3 sm:pr-5 lg:pr-6"
                  >
                    <div className="group/icon relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-[#1b1105] border border-amber-500/30 flex items-center justify-center cursor-pointer shrink-0 transition-colors duration-300 hover:border-amber-400/70">
                      {/* ਹਲਕੀ ਫੈਲਦੀ ਲਹਿਰ */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-lg border border-amber-300/60 opacity-0 scale-100 transition-all duration-500 ease-out group-hover/icon:opacity-100 group-hover/icon:scale-125"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-lg bg-amber-400/15 opacity-0 blur-[2px] transition-opacity duration-300 group-hover/icon:opacity-100"
                      />
                      {item.iconImage ? (
                        <img
                          src={item.iconImage}
                          alt=""
                          className="relative z-10 w-5 h-5 object-contain transition-[filter] duration-300 group-hover/icon:brightness-0 group-hover/icon:invert"
                        />
                      ) : (
                        <Icon className="relative z-10 w-5 h-5 text-[#f59e0b] transition-transform duration-300 group-hover/icon:scale-105" />
                      )}
                    </div>

                    <div className="leading-tight">
                      {item.title.split(" ").map((word, i) => (
                        <span
                          key={i}
                          className="block text-xs sm:text-sm font-bold text-white"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </motion.div>

                  {index !== highlights.length - 1 && (
                    <motion.span
                      variants={highlightItemVariants}
                      className="hidden sm:inline-block h-10 w-[1px] bg-white/15 mr-5 lg:mr-6 shrink-0"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </motion.div>

          {/* ਬਟਨ — ਪਹਿਲਾਂ ਵਾਲਾ #f59e0b ਰੰਗ ਤੇ ਹਲਕੀ shimmer ਲਹਿਰ */}
          <motion.div variants={leftItemVariants} className="mt-8 sm:mt-9">
            <motion.a
              href="#approach"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.18, ease: SMOOTH_EASE }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-xs sm:text-sm tracking-wider uppercase px-6 sm:px-7 py-3.5 transition-all duration-300 hover:-translate-y-0.5 shadow-[0_0_24px_rgba(245,158,11,0.28)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-2 -left-1/2 w-1/2 -skew-x-12 bg-white/35 blur-[2px] transition-transform duration-700 ease-out group-hover:translate-x-[340%]"
              />
              <span className="relative z-10">Discover Our Approach</span>
              <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ਸੱਜਾ ਹਿੱਸਾ: ਮੁਕੰਮਲ ਇਮੇਜ */}
        <motion.div
          variants={rightColumnVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="lg:col-span-6 flex items-center justify-center min-w-0"
        >
          <div className="relative w-full max-w-[520px] sm:max-w-[580px] rounded-2xl overflow-hidden">
            <img
              src={whoWeAreGraphic}
              alt="Who We Are Data Intelligence Graphic"
              className="w-full h-auto object-contain select-none pointer-events-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}