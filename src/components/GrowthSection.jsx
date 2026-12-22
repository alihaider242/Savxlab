import React from "react";
import { motion } from "framer-motion";
import { Layers, Database } from "lucide-react";
import targetExecutionIcon from "../assets/target-execution-icon.png";

const pillars = [
  {
    title: "Strategic Thinking",
    description: "Insight-driven approach",
    icon: Layers,
    fillGradient: "from-amber-400 via-orange-500 to-yellow-500",
    borderHover: "group-hover/icon:border-amber-400/80",
  },
  {
    title: "Reliable Data",
    description: "Accurate and verified",
    icon: Database,
    fillGradient: "from-orange-500 via-amber-500 to-rose-500",
    borderHover: "group-hover/icon:border-orange-400/80",
  },
  {
    title: "Targeted Execution",
    description: "Results that matter",
    iconImage: targetExecutionIcon,
    fillGradient: "from-yellow-400 via-amber-500 to-orange-600",
    borderHover: "group-hover/icon:border-yellow-400/80",
  },
];

const brands = [
  "Lamipak®",
  "Zebra™",
  "TechWave®",
  "OrbitData®",
  "Nexora®",
];

const SMOOTH_EASE = [0.22, 1, 0.36, 1];

const VIEWPORT_CONFIG = {
  once: true,
  amount: "some",
};

const headerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: SMOOTH_EASE,
    },
  },
};

const pillarsContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.08,
    },
  },
};

const pillarItem = {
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

const brandsContainer = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: SMOOTH_EASE,
      staggerChildren: 0.07,
      delayChildren: 0.12,
    },
  },
};

const brandItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: SMOOTH_EASE,
    },
  },
};

export default function IntelligenceSection() {
  return (
    <section className="w-full bg-black text-white py-14 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif]">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Top Badge & Heading */}
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col items-center"
        >
          {/* Top Badge */}
          <motion.div
            variants={fadeUpItem}
            className="inline-flex items-center justify-center px-3.5 sm:px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] mb-6 sm:mb-7"
          >
            <span className="text-[9px] sm:text-[11px] font-semibold tracking-[0.16em] text-gray-300 uppercase whitespace-nowrap">
              Trusted by businesses that think ahead
            </span>
          </motion.div>

          {/* Heading - SM اور MD پر صاف 2 لائنوں میں */}
          <motion.h2
            variants={fadeUpItem}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.14]"
          >
            <span className="block whitespace-nowrap text-white">
              Growth Begins With
            </span>
            <span className="block whitespace-nowrap text-[#f59e0b]">
              Better Intelligence.
            </span>
          </motion.h2>
        </motion.div>

        {/* 3 Pillars */}
        <motion.div
          variants={pillarsContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-10 sm:mt-12 w-full flex flex-col items-center md:flex-row md:items-center md:justify-center gap-6 md:gap-0"
        >
          <div className="w-fit flex flex-col items-start gap-6 md:w-full md:flex-row md:items-center md:justify-center md:gap-0">
            {pillars.map((item, index) => {
              const Icon = item.icon;
              return (
                <React.Fragment key={item.title}>
                  <motion.div
                    variants={pillarItem}
                    className="flex items-center justify-start gap-3 md:gap-2.5 lg:gap-4 px-2 md:px-2.5 lg:px-5 py-2 md:flex-1 md:justify-center lg:justify-start min-w-0"
                  >
                    {/* Hover صرف اس icon box پر — کوئی 3D موو نہیں، کوئی باہر کا کلر نہیں */}
                    <div
                      className={`group/icon relative w-12 h-12 sm:w-14 sm:h-14 md:w-10 md:h-10 lg:w-14 lg:h-14 shrink-0 rounded-xl bg-[#1b1206] border border-amber-500/35 flex items-center justify-center overflow-hidden cursor-pointer transition-colors duration-500 ease-out ${item.borderHover}`}
                    >
                      {/* ٹاپ رائٹ سے پورے باکس کے اندر سموتھلی پھیلنے والا کلر */}
                      <span
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-bl ${item.fillGradient} origin-top-right scale-0 opacity-0 rounded-xl transition-all duration-500 ease-out group-hover/icon:scale-100 group-hover/icon:opacity-100`}
                      />

                      {item.iconImage ? (
                        <img
                          src={item.iconImage}
                          alt=""
                          className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 md:w-5 md:h-5 lg:w-7 lg:h-7 object-contain transition-[filter] duration-500 ease-out group-hover/icon:brightness-0 group-hover/icon:invert"
                        />
                      ) : (
                        <Icon className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 md:w-5 md:h-5 lg:w-7 lg:h-7 text-amber-400 transition-colors duration-500 ease-out group-hover/icon:text-white" />
                      )}
                    </div>

                    <div className="text-left min-w-0">
                      <h3 className="text-sm sm:text-base md:text-xs lg:text-lg font-bold text-white whitespace-nowrap">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm md:text-[11px] lg:text-sm text-gray-400 whitespace-nowrap">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>

                  {index !== pillars.length - 1 && (
                    <motion.div
                      variants={pillarItem}
                      className="hidden md:block h-10 lg:h-12 w-[1px] bg-white/15 shrink-0"
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </motion.div>

        {/* Trusted Brands Box */}
        <motion.div
          variants={brandsContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-12 sm:mt-14 w-full rounded-2xl border border-white/12 bg-[#0a0a0a] px-4 sm:px-8 py-6 sm:py-8"
        >
          <motion.p
            variants={brandItem}
            className="text-[10px] sm:text-xs font-semibold tracking-[0.18em] text-gray-400 uppercase mb-5 sm:mb-6"
          >
            Trusted by leading businesses
          </motion.p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 md:gap-x-10 gap-y-3.5">
            {brands.map((brand, index) => (
              <React.Fragment key={brand}>
                <motion.span
                  variants={brandItem}
                  whileHover={{ y: -2, color: "#ffffff" }}
                  transition={{ duration: 0.2, ease: SMOOTH_EASE }}
                  className="text-sm sm:text-base md:text-lg font-bold text-white/95 tracking-tight cursor-default"
                >
                  {brand}
                </motion.span>
                {index !== brands.length - 1 && (
                  <span className="hidden sm:inline-block h-4 w-[1px] bg-white/15" />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}