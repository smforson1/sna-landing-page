import { useEffect, useRef, useState } from "react";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import PathLine from "./components/PathLine";
import WaveDivider from "./components/WaveDivider";
import CTA from "./components/sections/CTA";
import Hero from "./components/sections/Hero";
import HowItWorks from "./components/sections/HowItWorks";
import OurWork from "./components/sections/OurWork";
import Programmes from "./components/sections/Programmes";
import UpcomingTabs from "./components/sections/UpcomingTabs";
import VolunteerPage from "./components/sections/VolunteerPage";

type PageView = "home" | "volunteer";

function getViewFromHash(): PageView {
  if (typeof window !== "undefined" && window.location.hash === "#volunteer") {
    return "volunteer";
  }
  return "home";
}

export default function App() {
  const journeyRef = useRef<HTMLDivElement | null>(null);
  const [view, setView] = useState<PageView>(getViewFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const nextView = getViewFromHash();
      setView(nextView);

      if (nextView === "volunteer") {
        window.scrollTo({ top: 0, behavior: "auto" });
      } else {
        const hash = window.location.hash;
        if (!hash || hash === "#top") {
          window.scrollTo({ top: 0, behavior: "auto" });
        } else {
          window.requestAnimationFrame(() => {
            const target = document.querySelector<HTMLElement>(hash);
            target?.scrollIntoView({ behavior: "smooth" });
          });
        }
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        {view === "volunteer" ? (
          <VolunteerPage />
        ) : (
          <>
            <Hero />

            <WaveDivider topColor="#F4F7FB" bottomColor="#FFFFFF" />

            <div ref={journeyRef} className="journey-shell">
              <PathLine containerRef={journeyRef} />
              <HowItWorks />
              <WaveDivider topColor="#FFFFFF" bottomColor="#F4F7FB" flip />
              <Programmes />
              <OurWork />
              <UpcomingTabs />
            </div>

            <WaveDivider topColor="#FFFFFF" bottomColor="#0A2A5E" />

            <CTA />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
