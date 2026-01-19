import { useEffect } from "react";
import Hero from "./ArticleSections/Hero.jsx";
import Quote from "./ArticleSections/Quote.jsx";
import FormatSection from "./ArticleSections/FormatSection.jsx";
import ContentSection from "./ArticleSections/ContentSection.jsx";
import NumberSevenSection from "./ArticleSections/NumberSevenSection.jsx";
import LetItOutSection from "./ArticleSections/LetItOutSection.jsx";
import AAASection from "./ArticleSections/AAASection.jsx";
import WinnerSection from "./ArticleSections/WinnerSection.jsx";
import TheVoidSection from "./ArticleSections/TheVoidSection.jsx";
import SummarySection from "./ArticleSections/SummarySection.jsx";
import HonorableMentionsSection from "./ArticleSections/HonorableMentionsSection.jsx";
import AccessibilitySection from "./ArticleSections/AccessibilitySection.jsx";
import RestSection from "./ArticleSections/RestSection.jsx";

export default function Article() {
  useEffect(() => {
    // Handle hash navigation after component mounts
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, []);
  return (
    <div className="page">
      <div className="shell">
        <article className="card" aria-label="Article">
          <Hero />

          <main className="article">
            <Quote />

            <div className="prose">
              <FormatSection />
              <ContentSection />
              <NumberSevenSection />
              <LetItOutSection />
              <AAASection />
              <WinnerSection />
              <TheVoidSection />
              <SummarySection />
              <HonorableMentionsSection />
              <AccessibilitySection />
              <RestSection />
            </div>
          </main>
        </article>
      </div>
    </div>
  );
}
