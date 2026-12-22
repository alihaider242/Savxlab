import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";

// अपनी इमेजेज़ का सही पाथ यहाँ सेट करें
import light1 from "../../assets/images/light1.webp";
import light2 from "../../assets/images/light2.webp";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About Us", to: "/about" },
  {
    name: "Services",
    to: "/services",
    hasDropdown: true,
    children: [
      { name: "All Services", to: "/services" },
      { name: "Data Engineering", to: "/services/data-engineering" },
      { name: "AI & Analytics", to: "/services/ai-analytics" },
      { name: "Cloud Strategy", to: "/services/cloud-strategy" },
    ],
  },
  { name: "Industries", to: "/industries" },
  { name: "Case Studies", to: "/case-studies" },
  { name: "Insights", to: "/insights" },
  { name: "Contact", to: "/contact" },
];

const drawerVariants = {
  hidden: { x: "-100%", opacity: 0.96 },
  visible: {
    x: "0%",
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 30,
      mass: 0.75,
      when: "beforeChildren",
      staggerChildren: 0.035,
      delayChildren: 0.04,
    },
  },
  exit: {
    x: "-100%",
    opacity: 0.95,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
      when: "afterChildren",
      staggerChildren: 0.02,
      staggerDirection: -1,
    },
  },
};

const logoVariants = {
  hidden: { x: -22, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    x: -14,
    opacity: 0,
    transition: { duration: 0.16, ease: "easeIn" },
  },
};

const itemVariants = {
  hidden: { x: -16, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut" },
  },
  exit: {
    x: -12,
    opacity: 0,
    transition: { duration: 0.14, ease: "easeIn" },
  },
};

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  const mobileDrawer =
    typeof document !== "undefined"
      ? createPortal(
          <AnimatePresence>
            {isOpen && (
              <div className="lg:hidden fixed inset-0 z-[9999] flex font-['Inter',sans-serif]">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => setIsOpen(false)}
                  className="fixed inset-0 bg-black/75 backdrop-blur-sm"
                />

                {/* Drawer Panel */}
                <motion.aside
                  variants={drawerVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="relative z-10 w-[82vw] max-w-sm h-full bg-[#0d0d0d] border-r border-white/15 px-5 py-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
                >
                  <div>
                    {/* 1. पहले पूरा लोगो (SAV X | DATA LABS) — سموتھ ٹائمنگ کے ساتھ */}
                    <motion.div
                      variants={logoVariants}
                      className="flex items-center justify-between pb-5 mb-5 border-b border-white/10"
                    >
                      <Link
                        to="/"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-2.5 text-white shrink-0"
                      >
                        <span className="text-xl font-black tracking-tight">
                          SAV X
                        </span>
                        <span className="h-5 w-[1px] bg-white/40" />
                        <span className="text-[10px] leading-tight font-bold tracking-widest text-white/80 uppercase">
                          Data
                          <br />
                          Labs
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="p-2 rounded-lg bg-white/5 border border-white/15 text-gray-200 hover:text-white hover:border-[#f59e0b]/60 transition shrink-0"
                        aria-label="Close Menu"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </motion.div>

                    {/* 2. फिर Home, About Us, Services, ... Contact तरतीबवार */}
                    <nav className="flex flex-col gap-2.5">
                      {navLinks.map((link) => {
                        const isActive = pathname === link.to;

                        if (link.hasDropdown) {
                          return (
                            <motion.div
                              key={link.name}
                              variants={itemVariants}
                              className="space-y-1.5"
                            >
                              <div className="flex items-center justify-between rounded-xl bg-white/5 border border-white/15 overflow-hidden">
                                <Link
                                  to={link.to}
                                  onClick={() => setIsOpen(false)}
                                  className={`flex-1 px-4 py-3 text-sm font-semibold transition ${
                                    isActive
                                      ? "text-[#f59e0b]"
                                      : "text-gray-200 hover:text-white"
                                  }`}
                                >
                                  {link.name}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setMobileServicesOpen((prev) => !prev)
                                  }
                                  className="px-3.5 py-3 text-gray-300 hover:text-[#f59e0b]"
                                  aria-label="Toggle Services Submenu"
                                >
                                  <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-200 ${
                                      mobileServicesOpen
                                        ? "rotate-180 text-[#f59e0b]"
                                        : ""
                                    }`}
                                  />
                                </button>
                              </div>

                              {mobileServicesOpen && (
                                <div className="pl-3 space-y-1">
                                  {link.children.map((sub) => (
                                    <Link
                                      key={sub.to}
                                      to={sub.to}
                                      onClick={() => setIsOpen(false)}
                                      className={`block rounded-lg px-3.5 py-2 text-xs font-semibold border ${
                                        pathname === sub.to
                                          ? "bg-[#f59e0b]/15 border-[#f59e0b]/50 text-[#f59e0b]"
                                          : "bg-white/[0.03] border-white/10 text-gray-300 hover:text-white"
                                      }`}
                                    >
                                      {sub.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </motion.div>
                          );
                        }

                        return (
                          <motion.div key={link.name} variants={itemVariants}>
                            <Link
                              to={link.to}
                              onClick={() => setIsOpen(false)}
                              className={`group relative flex items-center justify-between px-4 py-3 rounded-xl border transition text-sm font-semibold overflow-hidden ${
                                isActive
                                  ? "bg-[#f59e0b]/15 border-[#f59e0b]/60 text-[#f59e0b]"
                                  : "bg-white/5 border-white/15 text-gray-200 hover:text-white hover:border-[#f59e0b]/60 hover:bg-white/10"
                              }`}
                            >
                              <span className="relative">
                                {link.name}
                                <span className="block h-[2px] w-0 bg-[#f59e0b] transition-all duration-300 group-hover:w-full" />
                              </span>
                            </Link>
                          </motion.div>
                        );
                      })}
                    </nav>
                  </div>

                  {/* 3. आख़िर में CTA बटन */}
                  <motion.div variants={itemVariants} className="mt-6">
                    <Link
                      to="/contact"
                      onClick={() => setIsOpen(false)}
                      className="group flex w-full items-center justify-center gap-2 bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-xs tracking-wider uppercase px-5 py-3.5 rounded-xl transition"
                    >
                      Let's Talk Growth
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
                    </Link>
                  </motion.div>
                </motion.aside>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 w-full max-w-full overflow-x-clip bg-[#090705]/80 backdrop-blur-md z-50 font-['Inter',sans-serif]">
        {/* बाईं तरफ की लाइट इमेज (Light 1) — स्क्रॉल पर हाइड */}
        <img
          src={light1}
          alt="Light Left"
          className={`pointer-events-none select-none absolute -top-4 left-0 sm:-left-6 md:-left-10 w-[180px] sm:w-[270px] md:w-[420px] max-w-none z-0 transition-opacity duration-300 ${
            isScrolled ? "opacity-0" : "opacity-80"
          }`}
        />

        {/* दाईं तरफ की लाइट इमेज (Light 2) — स्क्रॉल पर हाइड */}
        <img
          src={light2}
          alt="Light Right"
          className={`pointer-events-none select-none absolute -top-4 right-0 sm:-right-6 md:-right-10 w-[160px] sm:w-[260px] md:w-[420px] max-w-none z-0 transition-opacity duration-300 ${
            isScrolled ? "opacity-0" : "opacity-80"
          }`}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 h-20 flex items-center justify-between">
          {/* लोगो */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 text-white shrink-0"
          >
            <span className="text-2xl font-black tracking-tight transition-transform duration-200 group-hover:scale-[1.02]">
              SAV X
            </span>
            <span className="h-5 w-[1px] bg-white/40"></span>
            <span className="text-[10px] leading-tight font-bold tracking-widest text-white/80 uppercase">
              Data
              <br />
              Labs
            </span>
          </Link>

          {/* डेस्कटॉप नेविगेशन लिंक्स */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive =
                link.to === "/"
                  ? pathname === "/"
                  : pathname === link.to || pathname.startsWith(`${link.to}/`);

              if (link.hasDropdown) {
                return (
                  <div key={link.name} className="relative group">
                    <Link
                      to={link.to}
                      className={`relative flex items-center gap-1 py-1 text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[#f59e0b]"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      <span>{link.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 group-hover:text-[#f59e0b]" />
                      <span
                        className={`pointer-events-none absolute left-0 -bottom-0.5 h-[2px] w-full origin-left rounded-full bg-[#f59e0b] transition-transform duration-300 ease-out ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>

                    <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-52 z-50">
                      <div className="rounded-xl bg-[#110e0a] border border-white/15 p-2 shadow-2xl">
                        {link.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            className={`block rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                              pathname === sub.to
                                ? "bg-[#f59e0b]/15 text-[#f59e0b]"
                                : "text-gray-300 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  to={link.to}
                  className={`group relative flex items-center gap-1 py-1 text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-[#f59e0b]"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span>{link.name}</span>
                  <span
                    className={`pointer-events-none absolute left-0 -bottom-0.5 h-[2px] w-full origin-left rounded-full bg-[#f59e0b] transition-transform duration-300 ease-out ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* डेस्कटॉप CTA बटन */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-[#f59e0b] hover:bg-[#fbbf24] text-black font-bold text-xs tracking-wider uppercase px-5 py-3 rounded-full transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)]"
            >
              Let's Talk Growth
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:rotate-12" />
            </Link>
          </div>

          {/* मोबाइल और टैबलेट (md) टॉगल बटन */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-xl bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-[#f59e0b]/50 transition shrink-0"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <X className="w-6 h-6" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.14 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </header>

      {mobileDrawer}
    </>
  );
}