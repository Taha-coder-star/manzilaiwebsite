import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import PinnedCounter from "./components/PinnedCounter";
import FeatureRail from "./components/FeatureRail";
import DashboardTour from "./components/DashboardTour";
import DemoVideo from "./components/DemoVideo";
import Comparison from "./components/Comparison";
import TwoCards from "./components/TwoCards";
import Team from "./components/Team";
import Partners from "./components/Partners";
import HomepageClose, { SiteFooter } from "./components/HomepageClose";

export default function App() {
  // The page renders client-side, after the browser's own jump to a #fragment found nothing.
  useEffect(() => {
    const jump = () => location.hash && document.getElementById(location.hash.slice(1))?.scrollIntoView();
    (document.fonts?.ready ?? Promise.resolve()).then(jump);
  }, []);

  return (
    <>
      <a className="skip" href="#hero">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <PinnedCounter />
        <FeatureRail />
        <DashboardTour />
        <DemoVideo />
        <Comparison />
        <TwoCards />
        <Team />
        <Partners />
        <HomepageClose />
      </main>
      <SiteFooter />
    </>
  );
}
