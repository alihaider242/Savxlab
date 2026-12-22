import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Star,
  Handshake,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

const partnerCards = [
  {
    id: "mark-evans",
    type: "testimonial",
    quote:
      "The team quickly understood our goals and delivered high-quality meetings with the right prospects.",
    name: "Mark Evans",
    role: "Head of Growth",
    company: "Lamipak",
    avatar:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=256&q=80",
  },
  {
    id: "laura-mitchell",
    type: "testimonial",
    quote:
      "Their data-driven approach helped us reach a more relevant audience and increase engagement.",
    name: "Laura Mitchell",
    role: "Marketing Director",
    company: "Point Science Analytics",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=256&q=80",
  },
  {
    id: "rating",
    type: "rating",
    score: "4.8/5",
    label: "Average Client Rating",
  },
  {
    id: "james-carter",
    type: "testimonial",
    quote:
      "A reliable partner for targeted, research-led campaigns that deliver measurable results.",
    name: "James Carter",
    role: "VP of Marketing",
    company: "TechNova",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=256&q=80",
  },
  {
    id: "angela-reed",
    type: "testimonial",
    quote:
      "They bring the right mix of strategy, data and execution to drive real pipeline growth.",
    name: "Angela Reed",
    role: "Director of Demand Gen",
    company: "DataBridge",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=256&q=80",
  },
  {
    id: "partnerships",
    type: "highlight",
    title: "Long-Term Partnerships",
    description: "Built on performance, transparency, and shared goals.",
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

const mainCardVariants = {
  hidden: { opacity: 0, x: -30, y: 14 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      duration: 0.7,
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
      delayChildren: 0.08,
    },
  },
};

const partnerCardVariants = {
  hidden: (index) => ({
    opacity: 0,
    x: index % 2 === 0 ? -22 : 22,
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

function PartnerCard({ card, index = 0 }) {
  if (card.type === "rating") {
    return (
      <motion.div
        custom={index}
        variants={partnerCardVariants}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: SMOOTH_EASE }}
        className="group relative h-full min-h-[210px] sm:min-h-[225px] rounded-2xl bg-[#111111] border border-white/12 hover:border-amber-400/70 p-6 flex flex-col items-center justify-center text-center overflow-hidden transition-colors duration-500 ease-out select-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),rgba(234,88,12,0.12)_45%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
        />
        <div className="relative z-10 w-full flex flex-col items-center">
          <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
            {card.score}
          </span>

          <div className="mt-2.5 flex items-center gap-1 text-[#f59e0b]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="w-4 h-4 fill-[#f59e0b] text-[#f59e0b] transition-transform duration-300 group-hover:scale-105"
              />
            ))}
          </div>

          <p className="mt-2.5 text-xs sm:text-sm text-gray-300 font-medium">
            {card.label}
          </p>

          <div className="mt-4 pt-3.5 w-full border-t border-white/12 flex items-center justify-center gap-5 text-xs sm:text-sm font-bold text-gray-200">
            <span>G²</span>
            <span>G</span>
            <span>in</span>
          </div>
        </div>
      </motion.div>
    );
  }

  if (card.type === "highlight") {
    return (
      <motion.div
        custom={index}
        variants={partnerCardVariants}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: SMOOTH_EASE }}
        className="group relative h-full min-h-[210px] sm:min-h-[225px] rounded-2xl bg-[#f59e0b] text-black p-6 flex flex-col justify-between text-left overflow-hidden transition-transform duration-300 select-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,251,235,0.55),rgba(251,146,60,0.28)_50%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
        />
        <div className="relative z-10 w-11 h-11 rounded-xl bg-black/15 flex items-center justify-center">
          <Handshake className="w-6 h-6 text-black transition-transform duration-300 group-hover:scale-110" />
        </div>

        <div className="relative z-10 mt-6">
          <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
            {card.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm font-medium text-black/85 leading-relaxed">
            {card.description}
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      custom={index}
      variants={partnerCardVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: SMOOTH_EASE }}
      className="group relative h-full min-h-[210px] sm:min-h-[225px] rounded-2xl bg-[#111111] border border-white/12 hover:border-amber-400/70 p-5 sm:p-6 flex flex-col justify-between text-left overflow-hidden transition-colors duration-500 ease-out select-none"
    >
      {/* ٹاپ رائٹ سے پورے کارڈ پر پھیلنے والا ہلکا کلر گریڈینٹ */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),rgba(234,88,12,0.12)_45%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <span className="text-xl font-black leading-none text-[#f59e0b]">
          “
        </span>
        <p className="mt-2 text-xs sm:text-sm text-gray-200/95 leading-relaxed line-clamp-4">
          “{card.quote}”
        </p>
      </div>

      <div className="relative z-10 mt-5 flex items-center gap-3 min-w-0">
        <div className="group/avatar relative w-10 h-10 rounded-full overflow-hidden border border-amber-500/40 shrink-0">
          <img
            src={card.avatar}
            alt={card.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 group-hover/avatar:scale-105"
          />
        </div>
        <div className="min-w-0 leading-tight">
          <h3 className="text-xs sm:text-sm font-bold text-white truncate">
            {card.name}
          </h3>
          <p className="text-[11px] text-gray-400 truncate">{card.role}</p>
          <p className="text-[11px] font-semibold text-[#f59e0b] truncate">
            {card.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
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
        setVisibleCount(6); // LG+: تمام 6 کارڈز
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, []);

  const maxStartIndex = Math.max(0, partnerCards.length - visibleCount);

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
      id="testimonials"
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
              What Our Partners Say
            </span>
          </motion.div>

          <motion.h2
            variants={headerItemVariants}
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.15] text-white"
          >
            Built on Trust.{" "}
            <span className="text-[#f59e0b]">Driven by Results.</span>
          </motion.h2>

          <motion.p
            variants={headerItemVariants}
            className="mt-3.5 text-xs sm:text-sm md:text-base text-gray-300/90 max-w-2xl leading-relaxed"
          >
            Real partnerships are built through consistent execution, transparent
            communication, and meaningful outcomes.
          </motion.p>
        </motion.div>

        {/* LG+ Layout: بائیں طرف فکس مین کارڈ + دائیں طرف 6 کارڈز کا گرڈ */}
        {visibleCount === 6 ? (
          <div className="mt-10 sm:mt-12 w-full grid grid-cols-12 gap-5 lg:gap-6 items-stretch">
            {/* فکس مین کارڈ (سلائیڈ نہیں ہوگا) */}
            <motion.div
              variants={mainCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="col-span-3 min-w-0 rounded-2xl bg-[#111111] border border-white/12 p-5 lg:p-6 flex flex-col justify-between text-left"
            >
              <div className="min-w-0">
                <span className="text-xl font-black leading-none text-[#f59e0b]">
                  “
                </span>
                <h3 className="mt-3 text-lg lg:text-xl xl:text-2xl font-extrabold tracking-tight leading-[1.24] text-white break-words">
                  Trusted by Growth-Focused Businesses
                </h3>
                <p className="mt-3.5 text-xs lg:text-[13px] xl:text-sm text-gray-300/90 leading-relaxed">
                  Our clients rely on us for targeted research, quality data, and
                  campaigns that create real business opportunities.
                </p>
              </div>

              <div className="mt-7">
                <motion.a
                  href="#contact"
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-xs sm:text-sm px-5 py-3 transition-all duration-300"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_70%)] origin-top-right scale-0 opacity-0 transition-all duration-500 ease-out group-hover:scale-150 group-hover:opacity-100"
                  />
                  <span className="relative z-10">Get in Touch</span>
                  <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.a>
              </div>
            </motion.div>

            {/* دائیں طرف 6 کارڈز */}
            <motion.div
              variants={cardsGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="col-span-9 min-w-0 grid grid-cols-3 gap-5 lg:gap-6 items-stretch"
            >
              {partnerCards.map((card, index) => (
                <PartnerCard key={card.id} card={card} index={index} />
              ))}
            </motion.div>
          </div>
        ) : (
          /* SM اور MD Layout: مین کارڈ فکس + باقی 6 کارڈز 1-1 سلائیڈر میں */
          <div className="mt-10 sm:mt-12 w-full flex flex-col gap-6">
            {/* فکس مین کارڈ */}
            <motion.div
              variants={mainCardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="w-full rounded-2xl bg-[#111111] border border-white/12 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 text-left"
            >
              <div className="max-w-xl min-w-0">
                <span className="text-xl font-black leading-none text-[#f59e0b]">
                  “
                </span>
                <h3 className="mt-2 text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight leading-[1.24] text-white break-words">
                  Trusted by Growth-Focused Businesses
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-300/90 leading-relaxed">
                  Our clients rely on us for targeted research, quality data, and
                  campaigns that create real business opportunities.
                </p>
              </div>

              <motion.a
                href="#contact"
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-xs sm:text-sm px-5 py-3 shrink-0 transition-all duration-300"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_70%)] origin-top-right scale-0 opacity-0 transition-all duration-500 ease-out group-hover:scale-150 group-hover:opacity-100"
                />
                <span className="relative z-10">Get in Touch</span>
                <ArrowUpRight className="relative z-10 w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.a>
            </motion.div>

            {/* 6 کارڈز کا سلائیڈنگ ٹریک */}
            <motion.div
              variants={cardsGridVariants}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="w-full overflow-hidden"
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
                {partnerCards.map((card, index) => (
                  <div
                    key={card.id}
                    className={`shrink-0 px-2 sm:px-2.5 ${
                      visibleCount === 1 ? "w-full" : "w-1/2"
                    }`}
                  >
                    <PartnerCard card={card} index={index} />
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* سلائیڈر کنٹرولز اور ڈاٹس */}
            {maxStartIndex > 0 && (
              <div className="relative z-20 mt-2 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={startIndex === 0}
                  aria-label="Previous partner card"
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
                  aria-label="Next partner card"
                  className="cursor-pointer p-2.5 rounded-full border border-white/15 bg-white/5 text-gray-200 hover:border-amber-400/70 hover:text-[#f59e0b] disabled:opacity-35 disabled:cursor-not-allowed transition"
                >
                  <ChevronRight className="w-4 h-4 pointer-events-none" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}