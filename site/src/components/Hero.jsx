import { useEffect, useRef, useState } from "react";
import useDemoSequence from "../hooks/useDemoSequence";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import useStageScroll from "../hooks/useStageScroll";
import DemoLink from "./DemoLink";
import WhatsAppDemo from "./WhatsAppDemo";
import LeadSummary from "./LeadSummary";
import { Arrow, ReplayIcon } from "./Icons";
import "../styles/Hero.css";

const delay = (ms) => ({ "--d": `${ms}ms` });

// The chat's own clock: ticks the last seconds up to 10:43, when the buyer asks about Saturday.
// Four ticks then it stops, so nothing keeps moving behind the headline. Not a statistic.
const CLOCK_FROM = 10 * 3600 + 42 * 60 + 56;
const CLOCK_TICKS = 4;
const pad = (n) => String(n).padStart(2, "0");

function DemoClock({ reducedMotion }) {
  const [tick, setTick] = useState(reducedMotion ? CLOCK_TICKS : 0);
  useEffect(() => {
    if (reducedMotion) return setTick(CLOCK_TICKS);
    if (tick >= CLOCK_TICKS) return undefined;
    const t = setTimeout(() => setTick(tick + 1), 1000);
    return () => clearTimeout(t);
  }, [tick, reducedMotion]);
  const t = CLOCK_FROM + tick;
  const text = `${pad(Math.floor(t / 3600))}:${pad(Math.floor(t / 60) % 60)}:${pad(t % 60)}`;
  // one span per character so the centred outline never shifts as digits change width
  return (
    <div className="hero__clock" aria-hidden="true">
      {[...text].map((ch, i) => <span key={i} className={ch === ":" ? "is-colon" : undefined}>{ch}</span>)}
    </div>
  );
}

export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const stageRef = useRef(null);
  const demo = useDemoSequence(reducedMotion, stageRef);

  const noShapes = useRef(null);

  useStageScroll(stageRef, noShapes, reducedMotion);

  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero__pill reveal" style={delay(0)}>
          <i aria-hidden="true" />For real-estate agencies in Pakistan
        </p>
        <div className="hero__head">
          <DemoClock reducedMotion={reducedMotion} />
          <h1 id="hero-title" className="hero__title display reveal" style={delay(70)}>
            Your agency’s property assistant, on&nbsp;WhatsApp.
          </h1>
        </div>
        <p className="hero__lede reveal" style={delay(140)}>
          Buyers can send a Roman Urdu message or voice note to your agency’s WhatsApp. Manzil AI finds relevant properties from your listings and sends your broker the buyer’s requirements.
        </p>
        <div className="cta-row reveal" style={delay(210)}>
          <DemoLink />
          <a className="btn btn--ghost" href="#demo-video">
            Watch the demo (2:30) <Arrow />
          </a>
        </div>
      </div>

      <div className="demo reveal" style={delay(320)} id="how" tabIndex={-1}>
        <div className="stage" ref={stageRef}>
          <WhatsAppDemo messages={demo.messages} typing={demo.typing} />
          <LeadSummary revealed={demo.revealed} viewing={demo.viewing} reducedMotion={reducedMotion} />
        </div>
        <div className="demo__foot">
          <p className="demo__note">Illustrative demo · Sample data</p>
          <button className="replay" type="button" aria-label="Replay the demo" onClick={demo.replay}>
            <ReplayIcon />Replay
          </button>
        </div>
      </div>
    </section>
  );
}
