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

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

const HomePage = () => (
  <>
    <Hero />
    <GrowthSection />
    <WhoWeAre />
    <WhatWeDo />
    <ImpactSection />
    <DifferenceSection />
    <HowWeWork />
    <IndustriesSection />
    <TestimonialsSection />
    <FaqSection />
    <CtaSection />
  </>
);

const SectionRoutePage = ({ component: Component }) => <Component />;

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <>
      <Loader isLoading={isLoading} onComplete={handleLoaderComplete} />
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen bg-[#090705] text-white flex flex-col">
          <Header />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<SectionRoutePage component={WhoWeAre} />} />
              <Route path="/services" element={<SectionRoutePage component={WhatWeDo} />} />
              <Route
                path="/services/data-engineering"
                element={<SectionRoutePage component={HowWeWork} />}
              />
              <Route
                path="/services/ai-analytics"
                element={<SectionRoutePage component={ImpactSection} />}
              />
              <Route
                path="/services/cloud-strategy"
                element={<SectionRoutePage component={DifferenceSection} />}
              />
              <Route
                path="/industries"
                element={<SectionRoutePage component={IndustriesSection} />}
              />
              <Route
                path="/case-studies"
                element={<SectionRoutePage component={TestimonialsSection} />}
              />
              <Route path="/insights" element={<SectionRoutePage component={FaqSection} />} />
              <Route path="/contact" element={<SectionRoutePage component={CtaSection} />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </>
  );
}