import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Boxes,
  Search,
  Layers,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

const steps = [
  {
    number: "01.",
    titleLine1: "Discover &",
    titleLine2: "Understand",
    description:
      "We understand your business, goals, target market, and ideal customer profile.",
    icon: Boxes,
  },
  {
    number: "02.",
    titleLine1: "Research &",
    titleLine2: "Identify",
    description:
      "We identify relevant markets, potential accounts, and the right decision-makers.",
    icon: Search,
  },
  {
    number: "03.",
    titleLine1: "Build &",
    titleLine2: "Execute",
    description:
      "We develop targeted campaigns and execute data-driven growth strategies.",
    icon: Layers,
  },
  {
    number: "04.",
    titleLine1: "Analyze &",
    titleLine2: "Optimize",
    description:
      "We evaluate performance, identify opportunities, and continuously improve results.",
    icon: TrendingUp,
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
  hidden: { opacity: 0, x: -20, y: 12 },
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

const stepCardVariants = {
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

function StepCard({ item, index = 0 }) {
  const Icon = item.icon;

  return (
    <motion.div
      custom={index}
      variants={stepCardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: SMOOTH_EASE }}
      className="group relative h-full min-h-[250px] lg:min-h-[245px] xl:min-h-[280px] rounded-2xl bg-[#0b0b0b] border border-white/12 hover:border-amber-400/70 p-5 lg:p-5 xl:p-6 flex flex-col items-start text-left overflow-hidden transition-colors duration-500 ease-out select-none"
    >
      {/* टॉप-राइट से पूरे कार्ड पर फैलने वाला हल्का कलर ग्रेडिएंट */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),rgba(234,88,12,0.12)_45%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
      />

      {/* आइकन बॉक्स */}
      <div className="group/icon relative z-10 w-11 h-11 lg:w-10 lg:h-10 xl:w-12 xl:h-12 rounded-xl bg-[#1b1105] border border-amber-500/35 flex items-center justify-center shrink-0 transition-colors duration-300 hover:border-amber-400/80">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl border border-amber-300/55 opacity-0 scale-100 transition-all duration-500 ease-out group-hover/icon:opacity-100 group-hover/icon:scale-125"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl bg-amber-400/15 opacity-0 blur-[2px] transition-opacity duration-300 group-hover/icon:opacity-100"
        />
        <Icon className="relative z-10 w-5 h-5 lg:w-4 lg:h-4 xl:w-5 xl:h-5 text-[#f59e0b] transition-transform duration-300 group-hover/icon:scale-105" />
      </div>

      {/* नंबर और टाइटल (LG पर कॉम्पैक्ट हेडिंग) */}
      <h3 className="relative z-10 mt-5 lg:mt-4 xl:mt-6 text-lg sm:text-xl md:text-xl lg:text-lg xl:text-2xl font-extrabold tracking-tight leading-[1.22] text-white">
        <span className="block">
          <span className="text-[#f59e0b]">{item.number}</span> {item.titleLine1}
        </span>
        <span className="block text-white">{item.titleLine2}</span>
      </h3>

      {/* डिस्क्रिप्शन */}
      <p className="relative z-10 mt-3 text-xs lg:text-[12.5px] xl:text-sm text-gray-400 leading-relaxed transition-colors duration-300 group-hover:text-gray-200">
        {item.description}
      </p>
    </motion.div>
  );
}

export default function HowWeWork() {
  const [visibleCount, setVisibleCount] = useState(4);
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setVisibleCount(1);
      } else if (width < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(4);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxStartIndex = Math.max(0, steps.length - visibleCount);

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
      id="how-we-work"
      className="w-full bg-[#090909] text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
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
              How We Work
            </span>
          </motion.div>

          <motion.h2
            variants={headerItemVariants}
            className="text-2xl sm:text-3xl md:text-3xl lg:text-5xl font-extrabold tracking-tight leading-[1.18] text-white"
          >
            A Smarter Process. A{" "}
            <span className="text-[#f59e0b]">Stronger Pipeline.</span>
          </motion.h2>

          <motion.p
            variants={headerItemVariants}
            className="mt-3.5 text-xs sm:text-sm md:text-sm lg:text-base text-gray-300/90 max-w-2xl leading-relaxed"
          >
            From the first conversation to measurable results, every step is built
            around your business objectives.
          </motion.p>
        </motion.div>

        {/* LG+ Grid */}
        {visibleCount === 4 ? (
          <motion.div
            variants={cardsGridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-10 sm:mt-12 w-full grid grid-cols-4 items-stretch gap-4 lg:gap-5 xl:gap-6"
          >
            {steps.map((item, index) => (
              <StepCard key={item.number} item={item} index={index} />
            ))}
          </motion.div>
        ) : (
          /* SM और MD पर 1-1 कार्ड स्लाइडिंग ट्रैक */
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
              {steps.map((item, index) => (
                <div
                  key={item.number}
                  className={`shrink-0 px-2 sm:px-2.5 ${
                    visibleCount === 1 ? "w-full" : "w-1/2"
                  }`}
                >
                  <StepCard item={item} index={index} />
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}

        {/* SM और MD स्लाइडर कंट्रोल्स और डॉट्स */}
        {visibleCount < 4 && maxStartIndex > 0 && (
          <div className="relative z-20 mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={startIndex === 0}
              aria-label="Previous step"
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
                  aria-label={`Go to step ${idx + 1}`}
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
              aria-label="Next step"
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