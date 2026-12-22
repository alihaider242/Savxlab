import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Laptop,
  HeartPulse,
  Database,
  Factory,
  Users,
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// پچھلے سیکشن والی بیک گراؤنڈ امیج (اپنی فائل کے مطابق نام/پاتھ تبدیل کر لیں)
import backgroundImage from "../assets/images/section6image.png";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

const industries = [
  {
    titleLine1: "Technology &",
    titleLine2: "SaaS",
    icon: Laptop,
  },
  {
    titleLine1: "Healthcare",
    titleLine2: "",
    icon: HeartPulse,
  },
  {
    titleLine1: "Financial",
    titleLine2: "Services",
    icon: Database,
  },
  {
    titleLine1: "Manufacturing",
    titleLine2: "",
    icon: Factory,
  },
  {
    titleLine1: "Professional",
    titleLine2: "Services",
    icon: Users,
  },
  {
    titleLine1: "Research &",
    titleLine2: "Insights",
    icon: Search,
  },
];

const headerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const headerItemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.62,
      ease: SMOOTH_EASE,
    },
  },
};

const cardsGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const industryCardVariants = {
  hidden: (index) => ({
    opacity: 0,
    x: index % 2 === 0 ? -24 : 24,
    y: 18,
  }),
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.62,
      ease: SMOOTH_EASE,
    },
  },
};

function IndustryCard({ item, index = 0 }) {
  const Icon = item.icon;

  return (
    <motion.div
      custom={index}
      variants={industryCardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: SMOOTH_EASE }}
      className="group relative h-full min-h-[126px] sm:min-h-[140px] rounded-2xl bg-[#0b0b0b]/90 border border-white/12 hover:border-amber-400/70 px-5 sm:px-6 py-5 flex items-center overflow-hidden transition-colors duration-500 ease-out select-none"
    >
      {/* ٹاپ رائٹ سے پورے کارڈ پر پھیلنے والا ہلکا کلر گریڈینٹ */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),rgba(234,88,12,0.12)_45%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
      />

      <div className="relative z-10 w-full flex items-center gap-4">
        {/* آئیکن + ہلکی لہر اور گلو ہوور */}
        <div className="group/icon relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#1b1105] border border-amber-500/35 flex items-center justify-center shrink-0 transition-colors duration-300 hover:border-amber-400/80">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl border border-amber-300/55 opacity-0 scale-100 transition-all duration-500 ease-out group-hover/icon:opacity-100 group-hover/icon:scale-125"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-xl bg-amber-400/15 opacity-0 blur-[2px] transition-opacity duration-300 group-hover/icon:opacity-100"
          />
          <Icon className="relative z-10 w-5 h-5 sm:w-6 sm:h-6 text-[#f59e0b] transition-transform duration-300 group-hover/icon:scale-105" />
        </div>

        {/* درمیانی باریک تقسیم کار لکیر */}
        <span className="h-9 sm:h-10 w-[1px] bg-white/15 shrink-0" />

        {/* ٹیکسٹ */}
        <div className="text-left min-w-0">
          <h3 className="text-base sm:text-lg lg:text-[19px] font-bold text-white leading-snug transition-colors duration-300 group-hover:text-amber-100">
            <span className="block">{item.titleLine1}</span>
            {item.titleLine2 && (
              <span className="block">{item.titleLine2}</span>
            )}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

export default function IndustriesSection() {
  const [visibleCount, setVisibleCount] = useState(6);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setVisibleCount(1); // SM: 1 کارڈ سلائیڈر
      } else if (width < 1024) {
        setVisibleCount(2); // MD: 2 کارڈز (1-1 کر کے سلائیڈ)
      } else {
        setVisibleCount(6); // LG+: تمام 6 کارڈز گرڈ میں
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxStartIndex = Math.max(0, industries.length - visibleCount);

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
    setStartIndex(Math.max(0, Math.min(maxStartIndex, nextIdx)));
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
      id="industries"
      className="relative w-full bg-[#090909] text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      {/* بیک گراؤنڈ امیج */}
      <motion.img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.9 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 1, ease: SMOOTH_EASE }}
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover"
      />

      <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center text-center">
        {/* Top Badge, Heading & Subheading */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="flex flex-col items-center"
        >
          <motion.div
            variants={headerItemVariants}
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-transparent border border-amber-500/40 mb-6"
          >
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#f59e0b] uppercase whitespace-nowrap">
              Industry-Focused Intelligence
            </span>
          </motion.div>

          <motion.h2
            variants={headerItemVariants}
            className="text-[18px] sm:text-3xl md:text-4xl lg:text-[46px] xl:text-[52px] font-extrabold tracking-tight leading-[1.16] text-white max-w-5xl"
          >
            <span className="block lg:inline">Deep Understanding. Across </span>
            <span className="block lg:inline text-[#f59e0b]">
              Diverse Industries.
            </span>
          </motion.h2>

          <motion.p
            variants={headerItemVariants}
            className="mt-3.5 text-xs sm:text-sm md:text-base text-gray-300/90 max-w-2xl leading-relaxed"
          >
            We help businesses navigate complex markets with targeted research,
            relevant audiences, and industry-focused growth strategies.
          </motion.p>
        </motion.div>

        {/* LG+ پر 6 کارڈز کا گرڈ */}
        {visibleCount === 6 ? (
          <motion.div
            variants={cardsGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-10 sm:mt-12 w-full grid grid-cols-3 items-stretch gap-5 lg:gap-6"
          >
            {industries.map((item, index) => (
              <IndustryCard key={item.titleLine1} item={item} index={index} />
            ))}
          </motion.div>
        ) : (
          /* SM اور MD پر 1-1 کارڈ سلائیڈنگ ٹریک */
          <motion.div
            variants={cardsGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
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
              {industries.map((item, index) => (
                <div
                  key={item.titleLine1}
                  className={`shrink-0 px-2 sm:px-2.5 ${
                    visibleCount === 1 ? "w-full" : "w-1/2"
                  }`}
                >
                  <IndustryCard item={item} index={index} />
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* SM اور MD سلائیڈر کنٹرولز اور ڈاٹس */}
        {visibleCount < 6 && maxStartIndex > 0 && (
          <div className="relative z-20 mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous industry"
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
                  aria-label={`Go to industry slide ${idx + 1}`}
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
              aria-label="Next industry"
              className="cursor-pointer p-2.5 rounded-full border border-white/15 bg-white/5 text-gray-200 hover:border-amber-400/70 hover:text-[#f59e0b] disabled:opacity-35 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="w-4 h-4 pointer-events-none" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}