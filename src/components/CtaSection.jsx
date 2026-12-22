import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, ArrowUpRight } from "lucide-react";

// ٹیکسٹ کے بیک گراؤنڈ والی امیج کا نام/پاتھ یہاں تبدیل کر لیں
import ctaBackgroundImage from "../assets/images/section12image.webp";

const SMOOTH_EASE = [0.22, 1, 0.36, 1];
const VIEWPORT_CONFIG = { once: true, amount: 0.2 };

const containerVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.72,
      ease: SMOOTH_EASE,
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -22, y: 12 },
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

export default function CtaSection() {
  return (
    <section
      id="contact"
      className="w-full bg-[#090909] text-white py-12 sm:py-14 md:py-16 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto">
        {/* بارڈر والا گول کنٹینر (پوری اسکرین پر نہیں) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.28, ease: SMOOTH_EASE }}
          className="group relative w-full min-h-[320px] sm:min-h-[350px] md:min-h-[330px] lg:min-h-[420px] rounded-2xl sm:rounded-3xl border border-white/15 hover:border-amber-400/55 bg-[#0e0e0e] overflow-hidden flex items-center transition-colors duration-500"
        >
          {/* بیک گراؤنڈ امیج */}
          <motion.img
            src={ctaBackgroundImage}
            alt="Laptop showing analytics and growth chart on dark desk"
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.95, ease: SMOOTH_EASE }}
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center z-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />

          {/* بائیں طرف سے واضح ڈارک گریڈینٹ (Tailwind purge سے آزاد) */}
          <div
            aria-hidden="true"
            style={{
              background:
                "linear-gradient(90deg, rgba(9,9,9,0.88) 0%, rgba(9,9,9,0.72) 42%, rgba(9,9,9,0.34) 68%, rgba(9,9,9,0.08) 100%)",
            }}
            className="pointer-events-none absolute inset-0 z-10"
          />

          {/* اندرونی کنٹینٹ */}
          <div className="relative z-20 w-full px-5 sm:px-8 md:px-10 lg:px-16 py-8 sm:py-9 md:py-7 lg:py-12 flex flex-col items-start text-left">
            {/* ٹیکسٹ کے پیچھے ہلکا سا ڈارک ریپر تاکہ ہر اسکرین پر کنٹراسٹ پکا رہے */}
            <div
              style={{
                background:
                  "radial-gradient(ellipse at left center, rgba(9,9,9,0.68) 0%, rgba(9,9,9,0.35) 68%, rgba(9,9,9,0) 100%)",
              }}
              className="rounded-2xl pr-4 sm:pr-8 py-1 flex flex-col items-start"
            >
              {/* ٹاپ بیج */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#160f06]/85 border border-amber-500/45 mb-3.5 sm:mb-4 md:mb-3 lg:mb-5"
              >
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.16em] text-[#f59e0b] uppercase whitespace-nowrap">
                  Let&apos;s Build What&apos;s Next
                </span>
              </motion.div>

              {/* ہیڈنگ — SM، MD اور LG پر 3 صاف لائنوں میں */}
              <motion.h2
                variants={itemVariants}
                className="text-[24px] sm:text-[36px] md:text-[38px] lg:text-[52px] font-extrabold tracking-tight leading-[1.14] text-white max-w-md md:max-w-lg lg:max-w-2xl"
              >
                <motion.span
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, delay: 0.14, ease: SMOOTH_EASE }}
                  className="block"
                >
                  Your Next Growth
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, delay: 0.22, ease: SMOOTH_EASE }}
                  className="block"
                >
                  Opportunity <span className="text-[#f59e0b]">Starts</span>
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.55, delay: 0.3, ease: SMOOTH_EASE }}
                  className="block text-[#f59e0b]"
                >
                  Here.
                </motion.span>
              </motion.h2>

              {/* آئیکن + سب-ٹیکسٹ */}
              <motion.div
                variants={itemVariants}
                className="mt-4 sm:mt-5 md:mt-3.5 lg:mt-6 flex items-center gap-3 sm:gap-3.5 lg:gap-4 max-w-sm md:max-w-md lg:max-w-lg"
              >
                <div className="group/icon relative w-10 h-10 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-xl bg-[#1b1105]/90 border border-amber-500/40 flex items-center justify-center shrink-0 transition-colors duration-300 hover:border-amber-400/80">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border border-amber-300/60 opacity-0 scale-100 transition-all duration-500 ease-out group-hover/icon:opacity-100 group-hover/icon:scale-125"
                  />
                  <TrendingUp className="relative z-10 w-4 h-4 lg:w-6 lg:h-6 text-[#f59e0b] transition-transform duration-300 group-hover/icon:scale-105" />
                </div>

                <div className="min-w-0 text-left">
                  <h3 className="text-xs sm:text-sm md:text-sm lg:text-base font-bold text-white leading-snug">
                    Ready to Grow Smarter?
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs md:text-xs lg:text-sm text-gray-200/95 leading-snug">
                    Talk to our team and discover what&apos;s possible for your
                    business.
                  </p>
                </div>
              </motion.div>

              {/* CTA بٹن */}
              <motion.div variants={itemVariants} className="mt-5 sm:mt-6 md:mt-4 lg:mt-8">
                <motion.a
                  href="#book-call"
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.18, ease: SMOOTH_EASE }}
                  className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-extrabold text-[11px] sm:text-xs md:text-xs lg:text-sm tracking-wider uppercase px-5 sm:px-6 lg:px-7 py-3 lg:py-3.5 transition-all duration-300 shadow-[0_0_24px_rgba(245,158,11,0.28)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.45),transparent_70%)] origin-top-right scale-0 opacity-0 transition-all duration-500 ease-out group-hover/btn:scale-150 group-hover/btn:opacity-100"
                  />
                  <span className="relative z-10 whitespace-nowrap">
                    Book Your Strategy Call
                  </span>
                  <ArrowUpRight className="relative z-10 w-4 h-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}