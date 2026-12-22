import React, { useEffect, useState, useCallback } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Loader from "./components/layout/Loader";
import Header from "./components/layout/Header";
import Hero from "./components/Hero";
import GrowthSection from "./components/GrowthSection";
import WhoWeAre from "./components/WhoWeAre";
import WhatWeDo from "./components/WhatWeDo";
import ImpactSection from "./components/ImpactSection";
import DifferenceSection from "./components/DifferenceSection";
import HowWeWork from "./components/HowWeWork";
import IndustriesSection from "./components/IndustriesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import FaqSection from "./components/FaqSection";
import CtaSection from "./components/CtaSection";
import Footer from "./components/layout/Footer";

// Route کے مطابق صحیح Section ID پر اسکرول کرنے کا میپ
const routeToSectionId = {
  "/": "home",
  "/about": "about",
  "/services": "services",
  "/services/data-engineering": "data-engineering",
  "/services/ai-analytics": "ai-analytics",
  "/services/cloud-strategy": "cloud-strategy",
  "/industries": "industries",
  "/case-studies": "case-studies",
  "/insights": "insights",
  "/contact": "contact",
};

function ScrollToSection() {
  const { pathname } = useLocation();

  useEffect(() => {
    const targetId = routeToSectionId[pathname];

    if (!targetId || targetId === "home") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      return;
    }

    // تھوڑا انتظار تاکہ موبائل ڈراور بند ہونے اور DOM سیٹ ہونے کے بعد درست اسکرول ہو
    const timer = setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

const HomePage = () => (
  <>
    <div id="home" className="scroll-mt-20">
      <Hero />
    </div>
    <GrowthSection />
    <div id="about" className="scroll-mt-20">
      <WhoWeAre />
    </div>
    <div id="services" className="scroll-mt-20">
      <WhatWeDo />
    </div>
    <div id="ai-analytics" className="scroll-mt-20">
      <ImpactSection />
    </div>
    <div id="cloud-strategy" className="scroll-mt-20">
      <DifferenceSection />
    </div>
    <div id="data-engineering" className="scroll-mt-20">
      <HowWeWork />
    </div>
    <div id="industries" className="scroll-mt-20">
      <IndustriesSection />
    </div>
    <div id="case-studies" className="scroll-mt-20">
      <TestimonialsSection />
    </div>
    <div id="insights" className="scroll-mt-20">
      <FaqSection />
    </div>
    <div id="contact" className="scroll-mt-20">
      <CtaSection />
    </div>
  </>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <Loader
        isLoading={isLoading}
        durationMs={1800}
        onComplete={handleLoaderComplete}
      />
      <BrowserRouter>
        <ScrollToSection />
        <div className="min-h-screen bg-[#090705] text-white flex flex-col">
          <Header />

          <main className="flex-1">
            <Routes>
              {/* تمام راستوں پر پورا HomePage دکھے گا تاکہ کوئی بھی سیکشن غائب نہ ہو */}
              <Route path="/*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </>
  );
}