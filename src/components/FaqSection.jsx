import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

// टॉप-लेफ्ट पर लगने वाली इमेज
import topLeftAccentImage from "../assets/images/section11image.png";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: "some" };

const faqs = [
  {
    number: "01",
    question: "What does SAV x DATA LABS do?",
    answer:
      "We provide B2B lead generation, data intelligence, market research, and strategic campaign solutions to help businesses identify opportunities and connect with potential customers.",
  },
  {
    number: "02",
    question: "What industries do you work with?",
    answer:
      "We work across Technology & SaaS, Healthcare, Financial Services, Manufacturing, Professional Services, and Research & Insights with tailored audience targeting.",
  },
  {
    number: "03",
    question: "How do you ensure data quality?",
    answer:
      "Every record goes through multi-step verification, enrichment, and intent validation before campaign execution so your team only engages accurate decision-makers.",
  },
  {
    number: "04",
    question: "Can you build a customized lead generation strategy?",
    answer:
      "Yes. We tailor ICP definitions, messaging, channels, and outreach cadences around your sales cycle, target markets, and revenue goals.",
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

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const faqItemVariants = {
  hidden: (idx) => ({
    opacity: 0,
    x: idx % 2 === 0 ? -22 : 22,
    y: 16,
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

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="relative w-full bg-[#090909] text-white py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      {/* सिर्फ़ टॉप-लेफ्ट पर इमेज */}
      <motion.img
        src={topLeftAccentImage}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: -16, y: -12 }}
        whileInView={{ opacity: 0.85, x: 0, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.9, ease: SMOOTH_EASE }}
        className="pointer-events-none select-none absolute top-0 left-0 w-24 sm:w-32 md:w-40 h-20 sm:h-28 md:h-32 object-contain object-left-top"
      />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">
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
            className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-transparent border border-amber-500/45 mb-5 sm:mb-6"
          >
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.18em] text-[#f59e0b] uppercase whitespace-nowrap">
              Got Questions?
            </span>
          </motion.div>

          <motion.h2
            variants={headerItemVariants}
            className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.15] text-white"
          >
            Everything You <span className="text-[#f59e0b]">Need to Know.</span>
          </motion.h2>

          <motion.p
            variants={headerItemVariants}
            className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-gray-300/90 max-w-2xl leading-relaxed"
          >
            Find quick answers to common questions about our services, process, and
            approach.
          </motion.p>
        </motion.div>

        {/* Accordion List */}
        <motion.div
          variants={listVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-10 sm:mt-12 w-full flex flex-col gap-3.5 sm:gap-4 text-left"
        >
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                key={item.number}
                custom={idx}
                variants={faqItemVariants}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.22, ease: SMOOTH_EASE }}
                className={`group relative rounded-2xl border overflow-hidden transition-colors duration-500 ease-out ${
                  isOpen
                    ? "bg-[#191005]/95 border-amber-400/75"
                    : "bg-[#0e0e0e]/95 border-white/12 hover:border-amber-400/65"
                }`}
              >
                {/* टॉप-राइट से फैलने वाला हल्का कलर ग्रेडिएंट */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(251,191,36,0.22),rgba(234,88,12,0.12)_45%,transparent_82%)] origin-top-right scale-0 opacity-0 transition-all duration-700 ease-out group-hover:scale-150 group-hover:opacity-100"
                />

                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="relative z-10 w-full cursor-pointer px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    {/* नंबर बैज + स्लाइडर स्ट्रोक */}
                    <div className="relative w-9 h-8 sm:w-10 sm:h-9 rounded-lg bg-[#f59e0b] text-black font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-lg border border-amber-300/70 opacity-0 scale-100 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-125"
                      />
                      <span className="relative z-10">{item.number}</span>
                    </div>

                    <span className="h-5 w-[1px] bg-white/15 shrink-0" />

                    <h3 className="text-sm sm:text-base md:text-lg font-bold text-white leading-snug">
                      {item.question}
                    </h3>
                  </div>

                  <span className="text-[#f59e0b] shrink-0 transition-transform duration-300">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-300 group-hover:text-[#f59e0b]" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: SMOOTH_EASE }}
                      className="relative z-10 overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-5 sm:pb-6 pt-1 sm:pl-[5.25rem] text-xs sm:text-sm md:text-[15px] text-gray-200/90 leading-relaxed border-t border-amber-500/15">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}