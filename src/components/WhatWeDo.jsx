import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Database,
  Mail,
  Layers,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import barChartIcon from "../assets/bar-chart-icon.png";
import targetExecutionIcon from "../assets/target-execution-icon.png";

const services = [
  {
    title: "B2B Lead Generation",
    description: "Connect with qualified prospects that matter.",
    icon: Users,
  },
  {
    title: "Account-Based Marketing",
    description: "Reach high-value accounts with focused strategies.",
    iconImage: targetExecutionIcon,
  },
  {
    title: "Market Research & Intelligence",
    description: "Gain insights, spot opportunities, and make smarter decisions.",
    iconImage: barChartIcon,
  },
  {
    title: "Data Mining & Enrichment",
    description: "Get accurate, structured, and actionable data.",
    icon: Database,
  },
  {
    title: "Email Marketing & Outreach",
    description: "Run targeted campaigns that generate real opportunities.",
    icon: Mail,
  },
  {
    title: "B2B Sampling & Research Solutions",
    description: "Access relevant audiences for reliable research.",
    icon: Layers,
  },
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

const headerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: SMOOTH_EASE,
    },
  },
};

const gridContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.58,
      ease: SMOOTH_EASE,
    },
  },
};

const ctaItem = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: SMOOTH_EASE,
    },
  },
};

function ServiceCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="group relative h-full min-h-[140px] sm:min-h-[148px] rounded-2xl bg-[#0b0b0b] border border-white/12 hover:border-amber-400/65 p-5 sm:p-6 flex items-center overflow-hidden transition-colors duration-500 ease-out select-none">
      {/* ٹاپ رائٹ سے سموتھلی پھیلنے والا یونیک کلر گریڈینٹ */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),rgba(234,88,12,0.14)_42%,rgba(190,24,93,0.06)_68%,transparent_88%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
      />

      {/* آئیکن، ٹیکسٹ اور تیر سب ایک ہی سینٹر لائن میں */}
      <div className="relative z-10 w-full flex items-center justify-between gap-3.5">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#1b1105] border border-amber-500/35 flex items-center justify-center shrink-0 transition-all duration-500 ease-out group-hover:border-amber-300/70 group-hover:bg-[#2a1606]">
            {item.iconImage ? (
              <img
                src={item.iconImage}
                alt=""
                className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
              />
            ) : (
              <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#f59e0b] transition-colors duration-500 ease-out group-hover:text-amber-300" />
            )}
          </div>

          <div className="text-left min-w-0 flex-1">
            <h3 className="text-[14px] sm:text-[15px] lg:text-[16px] font-bold text-white leading-snug whitespace-nowrap truncate transition-colors duration-300 group-hover:text-amber-50">
              {item.title}
            </h3>
            <p className="mt-1 text-xs sm:text-[13px] text-gray-400 leading-relaxed transition-colors duration-300 group-hover:text-gray-200">
              {item.description}
            </p>
          </div>
        </div>

        <ArrowUpRight className="w-4 h-4 text-[#f59e0b] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300" />
      </div>
    </div>
  );
}

export default function WhatWeDo() {
  const [visibleCount, setVisibleCount] = useState(6);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setVisibleCount(1);
      } else if (width < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(6);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxStartIndex = Math.max(0, services.length - visibleCount);

  useEffect(() => {
    if (startIndex > maxStartIndex) {
      setStartIndex(maxStartIndex);
    }
  }, [maxStartIndex, startIndex]);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxStartIndex, prev + 1));
  };

  const goToIndex = (nextIdx) => {
    const clamped = Math.max(0, Math.min(maxStartIndex, nextIdx));
    setStartIndex(clamped);
  };

  const handleDragEnd = (_, info) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold || info.velocity.x < -350) {
      handleNext();
    } else if (info.offset.x > swipeThreshold || info.velocity.x > 350) {
      handlePrev();
    }
  };

  const slidePercent = visibleCount === 1 ? 100 : 50;

  return (
    <section
      id="services"
      className="w-full bg-[#090909] text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Top Badge & Heading */}
        <motion.div
          variants={headerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col items-center"
        >
          <motion.div
            variants={headerItem}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-transparent border border-amber-500/40 mb-6"
          >
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#f59e0b] uppercase">
              What We Do
            </span>
          </motion.div>

          <motion.h2
            variants={headerItem}
            className="text-[16px] sm:text-3xl md:text-4xl lg:text-5xl xl:text-[50px] font-extrabold tracking-tight leading-[1.15] text-center max-w-4xl"
          >
            <span className="block text-white">
              Everything You Need to Reach the
            </span>
            <span className="block text-[#f59e0b]">Right People.</span>
          </motion.h2>
        </motion.div>

        {/* LG+ Grid */}
        {visibleCount === 6 ? (
          <motion.div
            variants={gridContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-10 sm:mt-12 w-full grid grid-cols-3 items-stretch gap-6"
          >
            {services.map((item) => (
              <motion.div
                key={item.title}
                variants={cardItem}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: SMOOTH_EASE }}
                className="h-full"
              >
                <ServiceCard item={item} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* SM & MD Slider */
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.6, ease: SMOOTH_EASE }}
            className="mt-10 sm:mt-12 w-full overflow-hidden"
          >
            <motion.div
              className="flex touch-pan-y"
              animate={{ x: `-${startIndex * slidePercent}%` }}
              transition={{ duration: 0.45, ease: SMOOTH_EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              dragDirectionLock
              onDragEnd={handleDragEnd}
            >
              {services.map((item) => (
                <div
                  key={item.title}
                  className={`shrink-0 px-2 sm:px-2.5 ${
                    visibleCount === 1 ? "w-full" : "w-1/2"
                  }`}
                >
                  <ServiceCard item={item} />
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* Controls & Dots */}
        {visibleCount < 6 && maxStartIndex > 0 && (
          <div className="relative z-20 mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous slide"
              className="cursor-pointer p-2.5 rounded-full border border-white/15 bg-white/5 text-gray-200 hover:border-amber-400/70 hover:text-[#f59e0b] disabled:opacity-35 disabled:cursor-not-allowed transition"
            >
              <ChevronLeft className="w-4 h-4 pointer-events-none" />
            </button>

            <div className="flex items-center gap-2.5">
              {Array.from({ length: maxStartIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`cursor-pointer h-2.5 rounded-full transition-all duration-300 ${
                    idx === startIndex
                      ? "w-7 bg-[#f59e0b]"
                      : "w-2.5 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={startIndex === maxStartIndex}
              aria-label="Next slide"
              className="cursor-pointer p-2.5 rounded-full border border-white/15 bg-white/5 text-gray-200 hover:border-amber-400/70 hover:text-[#f59e0b] disabled:opacity-35 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="w-4 h-4 pointer-events-none" />
            </button>
          </div>
        )}

        {/* Bottom CTA Button */}
        <motion.div
          variants={ctaItem}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-10 sm:mt-12"
        >
          <motion.a
            href="#all-services"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.18, ease: SMOOTH_EASE }}
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-xs sm:text-sm tracking-wider uppercase px-7 sm:px-8 py-3.5 transition-all duration-300 shadow-[0_0_24px_rgba(245,158,11,0.3)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_70%)] origin-top-right scale-0 opacity-0 transition-all duration-500 ease-out group-hover:scale-150 group-hover:opacity-100"
            />
            <span className="relative z-10">View All Services</span>
            <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}