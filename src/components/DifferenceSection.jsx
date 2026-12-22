import React from "react";
import { Target, Database, BarChart3, TrendingUp } from "lucide-react";

// اپنی دائیں طرف والی مکمل امیج کا نام/پاتھ یہاں تبدیل کریں
import differenceGraphic from "../assets/images/section8image.png";

const features = [
  {
    title: "Precision Targeting",
    description: "Research-driven targeting for the right audience.",
    icon: Target,
  },
  {
    title: "Verified Data",
    description: "Reliable business data for stronger campaigns.",
    icon: Database,
  },
  {
    title: "Strategic Intelligence",
    description: "Actionable insights for smarter decisions.",
    icon: BarChart3,
  },
  {
    title: "Measurable Growth",
    description: "Outcomes that matter to your business.",
    icon: TrendingUp,
  },
];

export default function DifferenceSection() {
  return (
    <section
      id="difference"
      className="w-full bg-[#090909] text-white py-14 sm:py-18 md:py-22 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* بایاں حصہ: ہیڈنگ، تفصیل اور 2x2 فیچرز */}
        <div className="lg:col-span-6 flex flex-col items-start text-left min-w-0">
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-[#f59e0b] uppercase mb-3">
            The SAV x Data Labs Difference
          </span>

          {/* SM پر تقریباً 3 لائنیں، LG پر صاف 2 لائنیں */}
          <h2 className="text-[23px] sm:text-3xl md:text-[40px] lg:text-[38px] xl:text-[44px] font-extrabold tracking-tight leading-[1.16] text-white max-w-xl">
            <span className="block">Not Just More Leads.</span>
            <span className="block">
              Better <span className="text-[#f59e0b]">Opportunities.</span>
            </span>
          </h2>

          <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm lg:text-[13px] xl:text-sm text-gray-300/90 leading-relaxed max-w-lg lg:line-clamp-3">
            Your business deserves more than generic databases and disconnected
            campaigns. We bring strategy, precision, and execution together.
          </p>

          {/* 2x2 فیچرز گرڈ */}
          <div className="mt-6 sm:mt-8 w-full grid grid-cols-1 sm:grid-cols-2">
            {features.map((item, index) => {
              const Icon = item.icon;
              const isLeftCol = index % 2 === 0;
              const isTopRow = index < 2;

              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-3 lg:gap-2.5 xl:gap-3.5 py-4 lg:py-3.5 xl:py-5 min-w-0 ${
                    isLeftCol
                      ? "sm:pr-5 lg:pr-4 xl:pr-6"
                      : "sm:pl-5 lg:pl-4 xl:pl-6 sm:border-l sm:border-white/12"
                  } ${
                    isTopRow
                      ? "border-b border-white/12"
                      : index === 2
                      ? "border-b sm:border-b-0 border-white/12"
                      : ""
                  }`}
                >
                  {/* آئیکن پر ہلکی لہر اور نرم گلو ہوور (بغیر ڈارک فل کے) */}
                  <div className="group/icon relative w-10 h-10 lg:w-9 lg:h-9 xl:w-11 xl:h-11 shrink-0 rounded-xl bg-[#1b1206] border border-amber-500/35 flex items-center justify-center cursor-pointer transition-colors duration-300 hover:border-amber-400/75">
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

                  <div className="text-left min-w-0">
                    <h3 className="text-sm lg:text-[13px] xl:text-base font-bold text-white leading-snug truncate">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs lg:text-[11px] xl:text-xs text-gray-400 leading-snug line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* دایاں حصہ: مکمل گرافک امیج (بغیر کسی اضافی باکس کے) */}
        <div className="lg:col-span-6 flex items-center justify-center min-w-0">
          <img
            src={differenceGraphic}
            alt="Precision targeting, verified data, strategic intelligence and measurable growth"
            className="w-full max-w-[500px] lg:max-w-[520px] xl:max-w-[580px] h-auto object-contain select-none pointer-events-none"
          />
        </div>
      </div>
    </section>
  );
}