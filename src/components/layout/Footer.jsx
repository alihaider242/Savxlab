import React, { useState } from "react";
import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";

// बॉटम-राइट पर लगने वाली इमेज
import footerAccentImage from "../../assets/images/footer.png";

const companyLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Approach", href: "#approach" },
  { label: "Industries", href: "#industries" },
  { label: "Case Studies", href: "#case-studies" },
];

const serviceLinks = [
  { label: "B2B Lead Generation", href: "#services" },
  { label: "Account-Based Marketing", href: "#services" },
  { label: "Market Research", href: "#services" },
  { label: "Data Mining & Enrichment", href: "#services" },
  { label: "Email Marketing", href: "#services" },
];

const resourceLinks = [
  { label: "Insights", href: "#insights" },
  { label: "FAQs", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function TiltColumn({ children, className = "" }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: (-y * 7).toFixed(2),
      rotateY: (x * 9).toFixed(2),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(0)`,
      }}
      className={`group relative rounded-2xl transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </div>
  );
}

function HoverUnderline({ className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`mt-2 block h-[2px] w-0 rounded-full bg-[#f59e0b] opacity-0 transition-all duration-300 group-hover:w-12 group-hover:opacity-100 ${className}`}
    />
  );
}

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#090909] text-white pt-16 sm:pt-20 pb-8 px-4 sm:px-6 lg:px-8 font-['Inter',sans-serif] overflow-hidden border-t border-white/10">
      {/* बॉटम-राइट पर footer.png */}
      <img
        src={footerAccentImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-0 right-0 w-64 sm:w-96 md:w-[32rem] lg:w-[40rem] h-auto max-h-48 sm:max-h-56 object-contain object-right-bottom opacity-95 z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-6 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-7 lg:gap-8 items-start">
          {/* Brand / Logo */}
          <TiltColumn className="col-span-2 md:col-span-2 lg:col-span-1 order-1 p-3 sm:p-4 md:border-l-0">
            <div className="flex items-center gap-3">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                SAV X
              </span>
              <span className="h-7 w-[1.5px] bg-white/30" />
              <div className="leading-none text-[11px] font-bold tracking-[0.16em] text-gray-200 uppercase">
                <span className="block">DATA</span>
                <span className="block mt-0.5">LABS</span>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-gray-300/90 leading-relaxed max-w-[230px]">
              Intelligent Data. Meaningful Connections. Measurable Growth.
            </p>

            <HoverUnderline className="h-[2.5px]" />
          </TiltColumn>

          {/* Company */}
          <TiltColumn className="col-span-1 md:col-span-2 lg:col-span-1 order-2 p-3 sm:p-4 md:border-l-0 lg:border-l lg:border-white/12 lg:rounded-none">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Company
            </h3>
            <HoverUnderline />
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-gray-400">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center transition-all duration-300 hover:text-[#f59e0b] hover:translate-x-1.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </TiltColumn>

          {/* Our Services (MD पर Company के بالکل ساتھ لیفٹ کی طرف اٹیچ) */}
          <TiltColumn className="col-span-2 md:col-span-2 lg:col-span-1 order-4 md:order-3 p-3 sm:p-4 md:-ml-4 lg:ml-0 md:border-l-0 lg:border-l lg:border-white/12 lg:rounded-none">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Our Services
            </h3>
            <HoverUnderline />
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-gray-400">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center transition-all duration-300 hover:text-[#f59e0b] hover:translate-x-1.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </TiltColumn>

          {/* Resources */}
          <TiltColumn className="col-span-1 md:col-span-2 lg:col-span-1 order-3 md:order-5 lg:order-4 p-3 sm:p-4 md:border-l-0 lg:border-l lg:border-white/12 lg:rounded-none">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Resources
            </h3>
            <HoverUnderline />
            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-gray-400">
              {resourceLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center transition-all duration-300 hover:text-[#f59e0b] hover:translate-x-1.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </TiltColumn>

          {/* Get in Touch */}
          <TiltColumn className="col-span-2 md:col-span-4 md:col-start-3 lg:col-start-auto lg:col-span-2 xl:col-span-1 order-5 md:order-6 p-3 sm:p-4 md:border-l-0 lg:border-l lg:border-white/12 lg:rounded-none">
            <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
              Get in Touch
            </h3>
            <HoverUnderline />

            <p className="mt-4 text-xs sm:text-sm text-gray-300/90 leading-relaxed">
              Let&apos;s talk about your next growth opportunity.
            </p>

            <div className="mt-4 space-y-3 text-xs sm:text-[13px]">
              <a
                href="mailto:hello@savxdatalabs.com"
                className="group/link flex items-center gap-2.5 text-gray-300 hover:text-[#f59e0b] transition-all duration-300 hover:translate-x-1 min-w-0"
              >
                <span className="relative w-7 h-7 rounded-lg bg-[#1b1105] border border-amber-500/35 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/link:scale-110">
                  <Mail className="w-3.5 h-3.5 text-[#f59e0b]" />
                </span>
                <span className="truncate">hello@savxdatalabs.com</span>
              </a>

              <a
                href="https://linkedin.com/company/sav-x-data-labs"
                target="_blank"
                rel="noreferrer"
                className="group/link flex items-center gap-2.5 text-gray-300 hover:text-[#f59e0b] transition-all duration-300 hover:translate-x-1 min-w-0"
              >
                <span className="relative w-7 h-7 rounded-lg bg-[#1b1105] border border-amber-500/35 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover/link:scale-110">
                  <FaLinkedinIn className="w-3.5 h-3.5 text-[#f59e0b]" />
                </span>
                <span className="truncate">
                  linkedin.com/company/sav-x-data-labs
                </span>
              </a>
            </div>
          </TiltColumn>
        </div>

        {/* बॉटम बार */}
        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-gray-400">
          <p className="text-center sm:text-left">
            © 2026 SAV x DATA LABS. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 sm:gap-8">
            <a
              href="#privacy-policy"
              className="transition-all duration-300 hover:text-[#f59e0b] hover:-translate-y-0.5"
            >
              Privacy Policy
            </a>
            <a
              href="#terms"
              className="transition-all duration-300 hover:text-[#f59e0b] hover:-translate-y-0.5"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}