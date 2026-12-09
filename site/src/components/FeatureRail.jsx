import { useEffect, useRef, useState } from "react";
import { benefits } from "../data/benefits";
import { visuals } from "./AgencyBenefits";
import { Arrow, ReplayIcon } from "./Icons";
import useRailScroll from "../hooks/useRailScroll";
import "../styles/FeatureRail.css";

const total = String(benefits.length).padStart(2, "0");
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Numbered feature cards. Large screens: a pinned rail that slides sideways as you scroll (useRailScroll).
// Everywhere else: a plain stack.
export default function FeatureRail() {
  const [enquiryReplay, setEnquiryReplay] = useState(0);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const observersRef = useRef([]);
  useRailScroll(sectionRef, trackRef);

  // Handoff and listing cards play their CSS sequence once they come into view (enquiries has its own hook).
  useEffect(() => {
    if (reduced() || !window.IntersectionObserver) return;
    const track = trackRef.current;
    const listings = track.querySelector(".benefit-column--listings");
    const broker = track.querySelector(".benefit-column--handoff");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-playing");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    observer.observe(listings);
    const brokerObserver = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        broker.classList.add("is-playing");
        brokerObserver.unobserve(broker);
      } else {
        // hide the steps only once the observer is live, so a silent one leaves them shown
        broker.classList.add("is-ready");
      }
    }, { threshold: 0.45 });
    brokerObserver.observe(broker);
    observersRef.current = [observer, brokerObserver];
    return () => {
      observer.disconnect();
      brokerObserver.disconnect();
      observersRef.current = [];
    };
  }, []);

  const replay = () => {
    if (reduced()) return;
    setEnquiryReplay((version) => version + 1);
    observersRef.current.forEach((o) => o.disconnect());
    const cards = trackRef.current.querySelectorAll(".benefit-column--handoff, .benefit-column--listings");
    cards.forEach((card) => card.classList.remove("is-playing"));
    // Recalculate once so every CSS sequence restarts, even on rapid clicks.
    void trackRef.current.offsetWidth;
    cards.forEach((card) => card.classList.add("is-playing"));
  };

  // prev/next (pinned only): scroll to the next card position above or below the current one
  const step = (dir) => {
    const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const offsets = [...sectionRef.current.querySelectorAll(".rail__anchor")].map((a) => a.getBoundingClientRect().top - pad);
    const target = dir > 0 ? offsets.find((o) => o > 2) : offsets.findLast((o) => o < -2);
    if (target !== undefined) window.scrollBy({ top: target });
  };

  return (
    <section className="rail" id="benefits" aria-labelledby="rail-title" ref={sectionRef} style={{ "--n": benefits.length }}>
      {/* nav targets; useRailScroll places each where its card is in view */}
      {benefits.map((b) => <span className="rail__anchor" id={b.anchor} key={b.id} />)}
      <div className="rail__pin">
        <div className="rail__head">
          <h2 id="rail-title" className="rail__title display">One enquiry, from WhatsApp to your&nbsp;team.</h2>
          <div className="rail__controls">
            <button type="button" className="rail__btn rail__btn--prev" aria-label="Previous card" onClick={() => step(-1)}><Arrow /></button>
            <button type="button" className="rail__btn" aria-label="Next card" onClick={() => step(1)}><Arrow /></button>
          </div>
        </div>
        <div className="rail__clip">
          <ol className="rail__track" ref={trackRef}>
            {benefits.map((b, i) => {
              const Visual = visuals[b.id];
              return (
                <li className={`rail__card benefit-column benefit-column--${b.id}`} key={b.id}>
                  <p className="rail__num" aria-hidden="true">{String(i + 1).padStart(2, "0")} / {total}</p>
                  <h3 className="rail__card-title">{b.title}</h3>
                  <p className="rail__card-text">{b.description}</p>
                  <Visual replayVersion={enquiryReplay} />
                </li>
              );
            })}
          </ol>
        </div>
        <div className="rail__foot">
          <p className="rail__note">Illustrative examples</p>
          <button className="rail__replay" type="button" onClick={replay}><ReplayIcon />Replay examples</button>
        </div>
      </div>
    </section>
  );
}
