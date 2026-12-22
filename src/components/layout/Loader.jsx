import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader({
  isLoading = true,
  label = "Syncing Intelligence Streams",
  durationMs = 2500,
  onComplete,
}) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(isLoading);

  useEffect(() => {
    if (!isLoading) return;

    setVisible(true);
    setProgress(0);

    const startTime = performance.now();
    let doneTimer;
    let finished = false;

    const stepInterval = setInterval(() => {
      const elapsed = performance.now() - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      // آخری حصے میں تھوڑا سا نیچرل jitter لیکن مجموعی وقت ~durationMs
      const jitter = ratio < 0.9 ? (Math.random() - 0.5) * 0.04 : 0;
      const next = Math.min(100, Math.round(Math.max(0, ratio + jitter) * 100));

      setProgress(next);

      if (ratio >= 1 && !finished) {
        finished = true;
        setProgress(100);
        clearInterval(stepInterval);
        doneTimer = setTimeout(() => {
          setVisible(false);
          if (typeof onComplete === "function") {
            onComplete();
          }
        }, 250);
      }
    }, 100);

    return () => {
      clearInterval(stepInterval);
      clearTimeout(doneTimer);
    };
  }, [isLoading, durationMs, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.25, ease: "easeOut" },
          }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#090705] text-white font-['Inter',sans-serif] overflow-hidden select-none"
          aria-live="polite"
          aria-busy="true"
        >
          {/* Website Amber & Warm Gold Ambient Glows */}
          <div className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-amber-500/20 blur-[130px]" />
          <div className="pointer-events-none absolute -bottom-28 -right-24 h-80 w-96 rounded-full bg-yellow-500/15 blur-[130px]" />

          {/* Left Side Moving Animation Rail */}
          <div className="pointer-events-none absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 h-64 sm:h-80 w-8 flex flex-col items-center justify-between">
            <span className="h-full w-[2px] rounded-full bg-gradient-to-b from-transparent via-amber-400/40 to-transparent relative overflow-hidden">
              <motion.span
                animate={{ y: ["-100%", "360%"] }}
                transition={{ repeat: Infinity, duration: 1.9, ease: "linear" }}
                className="block h-20 w-full bg-gradient-to-b from-transparent via-amber-300 to-transparent"
              />
            </span>
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={{
                  scale: [1, 1.55, 1],
                  opacity: [0.35, 1, 0.35],
                  x: [0, 6, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                  delay: dot * 0.28,
                  ease: "easeInOut",
                }}
                className="h-2.5 w-2.5 rounded-full bg-[#f59e0b] shadow-[0_0_12px_#f59e0b]"
              />
            ))}
          </div>

          {/* Right Side Moving Animation Rail */}
          <div className="pointer-events-none absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 h-64 sm:h-80 w-8 flex flex-col items-center justify-between">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                animate={{
                  scale: [1, 1.55, 1],
                  opacity: [0.35, 1, 0.35],
                  x: [0, -6, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                  delay: dot * 0.28 + 0.15,
                  ease: "easeInOut",
                }}
                className="h-2.5 w-2.5 rounded-full bg-[#fbbf24] shadow-[0_0_12px_#fbbf24]"
              />
            ))}
            <span className="h-full w-[2px] rounded-full bg-gradient-to-b from-transparent via-amber-400/40 to-transparent relative overflow-hidden">
              <motion.span
                animate={{ y: ["360%", "-100%"] }}
                transition={{ repeat: Infinity, duration: 1.9, ease: "linear" }}
                className="block h-20 w-full bg-gradient-to-b from-transparent via-yellow-300 to-transparent"
              />
            </span>
          </div>

          {/* Center Content */}
          <div className="relative z-10 w-full max-w-md px-6 flex flex-col items-center">
            {/* 3D Geometric Core */}
            <div
              className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44"
              style={{ perspective: "1000px" }}
            >
              <motion.div
                animate={{ rotate: 360, rotateX: [18, -18, 18] }}
                transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                style={{ transformStyle: "preserve-3d" }}
                className="absolute inset-0 rounded-3xl border border-amber-400/35 bg-amber-500/[0.04]"
              />
              <motion.div
                animate={{ rotate: -360, rotateY: [-20, 20, -20] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: "linear" }}
                style={{ transformStyle: "preserve-3d" }}
                className="absolute inset-3 rounded-3xl border-2 border-dashed border-[#fbbf24]/50"
              />
              <motion.div
                animate={{ y: [-3, 3, -3] }}
                transition={{ repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
                className="relative flex flex-col items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#120d08] border border-amber-400/45 shadow-[0_0_38px_rgba(245,158,11,0.28)]"
              >
                <span className="text-lg sm:text-xl font-black tracking-tight text-white">
                  SAV X
                </span>
                <span className="mt-0.5 text-[9px] font-bold tracking-[0.22em] text-[#f59e0b] uppercase">
                  DATA LABS
                </span>
              </motion.div>
            </div>

            {/* Label & Percentage */}
            <div className="mt-7 w-full flex items-center justify-between text-xs font-semibold tracking-[0.16em] uppercase">
              <span className="text-amber-100/90 truncate pr-3">{label}</span>
              <span className="text-[#fbbf24] tabular-nums">{progress}%</span>
            </div>

            {/* Thick 24px Progress Bar */}
            <div className="mt-3 w-full h-[24px] rounded-xl bg-[#140f0a] border border-amber-400/40 p-[3px] shadow-[inset_0_0_18px_rgba(0,0,0,0.75),0_0_24px_rgba(245,158,11,0.2)] overflow-hidden relative">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.14, ease: "easeOut" }}
                className="relative h-full rounded-lg bg-gradient-to-r from-amber-600 via-[#f59e0b] to-[#fde047] overflow-hidden"
              >
                {/* Animated Diagonal Stripes inside Thick Bar */}
                <motion.div
                  animate={{ x: [0, 32] }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(135deg, rgba(255,255,255,0.32) 0px, rgba(255,255,255,0.32) 8px, transparent 8px, transparent 16px)",
                    backgroundSize: "32px 32px",
                  }}
                  className="absolute inset-0 w-[200%]"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}