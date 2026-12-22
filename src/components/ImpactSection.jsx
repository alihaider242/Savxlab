import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Database,
  Calendar,
  Users,
  Target,
  Info,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";

// اپنی بیک گراؤنڈ امیج (ٹاپ لیفٹ اور باٹم رائٹ کلر والی امیج) کا نام/پاتھ یہاں تبدیل کریں
import backgroundImage from "../assets/images/section6image.png";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

const metrics = [
  {
    value: "$4M+",
    title: "Revenue Generated",
    description: "Total revenue generated for clients.",
    icon: Database,
  },
  {
    value: "35+",
    title: "Meetings Booked",
    description: "For Lamipak in the last 3 months.",
    icon: Calendar,
  },
  {
    value: "7,000+",
    title: "Opt-ins Delivered",
    description: "For Lamipak in the last 5 months.",
    icon: Users,
  },
  {
    value: "100",
    title: "Qualified Leads",
    description: "BANT-qualified leads per month for Z.",
    icon: Target,
  },
];

const cardsGridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

const cardItemVariants = {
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
      duration: 0.65,
      ease: SMOOTH_EASE,
    },
  },
};

function MetricCard({ item, index = 0 }) {
  const Icon = item.icon;

  return (
    <motion.div
      custom={index}
      variants={cardItemVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: SMOOTH_EASE }}
      className="group relative h-full min-h-[168px] sm:min-h-[178px] rounded-2xl bg-[#0b0b0b]/90 border border-white/12 hover:border-amber-400/70 p-5 sm:p-6 flex flex-col justify-start overflow-hidden transition-colors duration-500 ease-out select-none"
    >
      {/* ٹاپ رائٹ سے پورے کارڈ پر پھیلنے والا ہلکا کلر گریڈینٹ */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.24),rgba(234,88,12,0.14)_45%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
      />

      {/* اوپر: آئیکن + ویلیو */}
      <div className="relative z-10 flex items-center gap-3.5 sm:gap-4">
        <div className="group/icon relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#1b1105] border border-amber-500/35 flex items-center justify-center shrink-0 transition-all duration-300 hover:border-amber-300/80 hover:bg-[#2a1606] hover:shadow-[0_0_16px_rgba(245,158,11,0.35)]">
          <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#f59e0b] transition-transform duration-300 group-hover/icon:scale-110 group-hover:text-amber-300" />
        </div>

        <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
          {item.value}
        </span>
      </div>

      {/* آئیکن/ویلیو کے بالکل قریب: ٹائٹل اور تفصیل */}
      <div className="relative z-10 mt-4 text-left">
        <h3 className="text-sm sm:text-base font-bold text-white leading-snug transition-colors duration-300 group-hover:text-amber-100">
          {item.title}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-gray-400 leading-snug transition-colors duration-300 group-hover:text-gray-200">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function ImpactSection() {
  const [visibleCount, setVisibleCount] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setVisibleCount(1); // SM: 1 کارڈ سلائیڈر
      } else if (width < 1024) {
        setVisibleCount(2); // MD: 2 کارڈز (1-1 کر کے سلائیڈ)
      } else {
        setVisibleCount(4); // LG+: تمام 4 کارڈز
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxStartIndex = Math.max(0, metrics.length - visibleCount);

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
      id="impact"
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
        {/* Top Badge */}
        <ScrollReveal
          as="div"
          className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-amber-500/40 bg-[#140e06]/80 mb-6"
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#f59e0b] uppercase whitespace-nowrap">
            The Impact Behind The Data
          </span>
        </ScrollReveal>

        {/* Heading — LG پر ایک لائن، SM/MD پر 2 لائنوں میں */}
        <ScrollReveal
          as="h2"
          direction="left"
          className="text-[18px] sm:text-4xl md:text-[44px] lg:text-[42px] font-extrabold tracking-tight leading-[1.15] max-w-5xl"
        >
          <span className="block lg:inline text-white">
            Numbers That Move Business{" "}
          </span>
          <span className="block lg:inline text-[#f59e0b]">Forward.</span>
        </ScrollReveal>

        {/* Subheading */}
        <ScrollReveal
          as="p"
          delay={0.08}
          className="mt-4 text-xs sm:text-sm md:text-base text-gray-300/90 max-w-2xl leading-relaxed"
        >
          We combine focused research, verified contact data, and strategic
          campaigns to help businesses create meaningful opportunities.
        </ScrollReveal>

        {/* LG+ پر 4 کارڈز کا گرڈ */}
        {visibleCount === 4 ? (
          <motion.div
            variants={cardsGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-10 sm:mt-12 w-full grid grid-cols-4 items-stretch gap-5 lg:gap-6"
          >
            {metrics.map((item, index) => (
              <MetricCard key={item.title} item={item} index={index} />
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
              {metrics.map((item, index) => (
                <div
                  key={item.title}
                  className={`shrink-0 px-2 sm:px-2.5 ${
                    visibleCount === 1 ? "w-full" : "w-1/2"
                  }`}
                >
                  <MetricCard item={item} index={index} />
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* SM اور MD پر ڈاٹس اور تیر */}
        {visibleCount < 4 && maxStartIndex > 0 && (
          <div className="relative z-20 mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous metric"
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
                  aria-label={`Go to metric slide ${idx + 1}`}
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
              aria-label="Next metric"
              className="cursor-pointer p-2.5 rounded-full border border-white/15 bg-white/5 text-gray-200 hover:border-amber-400/70 hover:text-[#f59e0b] disabled:opacity-35 disabled:cursor-not-allowed transition"
            >
              <ChevronRight className="w-4 h-4 pointer-events-none" />
            </button>
          </div>
        )}

        {/* Footer Note */}
        <ScrollReveal
          as="div"
          delay={0.12}
          className="mt-8 sm:mt-10 inline-flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-400"
        >
          <Info className="w-4 h-4 text-[#f59e0b] shrink-0" />
          <span>
            All metrics should be verified and approved by the client before
            publishing.
          </span>
        </ScrollReveal>
      </div>
    </section>
  );
}