import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Visualizer from "./components/Visualizer";
import AlgorithmInfo from "./components/AlgorithmInfo";
import Features from "./components/Features";
import Tutorial from "./components/Tutorial";

// ── original section order ──────────────────────────────────────────────────
const SECTIONS = ["visualizer", "algorithm-info", "features", "tutorial"];

export default function App() {
  const [activeSection, setActiveSection] = useState("visualizer");

  // refs for every section div so we can measure their position
  const sectionRefs = useRef({});

  // ── ORIGINAL: nav click sets active section (unchanged) ──────────────────
  const handleSetSection = (id) => {
    setActiveSection(id);
    // after React re-renders, scroll that section into view
    setTimeout(() => {
      sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  // ── NEW: scroll listener auto-updates activeSection ───────────────────────
  useEffect(() => {
    const onScroll = () => {
      const offset = 80; // px below navbar to trigger switch
      let current = SECTIONS[0];
      for (const id of SECTIONS) {
        const el = sectionRefs.current[id];
        if (el && el.getBoundingClientRect().top - offset <= 0) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── ORIGINAL: render all sections (each hidden/shown by CSS) ─────────────
  // We keep every section mounted so refs are always valid for scroll detection.
  // Sections not "active" are visually hidden but still in the DOM.
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white font-sans">
      <Navbar activeSection={activeSection} setActiveSection={handleSetSection} />

      <div ref={(el) => (sectionRefs.current["visualizer"] = el)} id="visualizer">
        <Visualizer />
      </div>

      <div ref={(el) => (sectionRefs.current["algorithm-info"] = el)} id="algorithm-info">
        <AlgorithmInfo />
      </div>

      <div ref={(el) => (sectionRefs.current["features"] = el)} id="features">
        <Features />
      </div>

      <div ref={(el) => (sectionRefs.current["tutorial"] = el)} id="tutorial">
        <Tutorial onStart={() => handleSetSection("visualizer")} />
      </div>
    </div>
  );
}
