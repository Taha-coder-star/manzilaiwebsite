import { useLayoutEffect, useRef, useState } from "react";
import { voiceNote } from "../data/benefits";
import { conversation } from "../data/demo";
import useEnquirySequence from "../hooks/useEnquirySequence";
import "../styles/AgencyBenefits.css";

// The listing the hero bot sends Ahmed (read-only).
const { listing } = conversation.find((step) => step.listing);

function MessageBubble({ children, className = "" }) {
  return <div className={`benefit-message ${className}`}>{children}</div>;
}

function Connector() {
  return (
    <svg className="benefit-connector benefit-connector--straight" viewBox="0 0 20 35" aria-hidden="true">
      <path className="benefit-path benefit-path--straight" d="M10 0v29m-4-4 4 4 4-4" />
    </svg>
  );
}

function EnquiryVisual({ replayVersion }) {
  const visualRef = useRef(null);
  const messageRef = useRef(null);
  const dhaTermRef = useRef(null);
  const apartmentTermRef = useRef(null);
  const dhaChipRef = useRef(null);
  const apartmentChipRef = useRef(null);
  const budgetTermRef = useRef(null);
  const budgetChipRef = useRef(null);
  const [connectors, setConnectors] = useState(null);
  useEnquirySequence(visualRef, Boolean(connectors), replayVersion);

  useLayoutEffect(() => {
    const elements = [visualRef, messageRef, dhaTermRef, apartmentTermRef, budgetTermRef, dhaChipRef, apartmentChipRef, budgetChipRef].map((ref) => ref.current);
    let frame;
    let active = true;
    const measure = () => {
      // Use the SVG coordinate space itself (the panel has a border).
      const visual = visualRef.current.querySelector("svg").getBoundingClientRect();
      const message = messageRef.current.getBoundingClientRect();
      const rect = (ref) => ref.current.getBoundingClientRect();
      const center = (box) => box.left + box.width / 2 - visual.left;
      // The message wraps differently per width; order chips like their terms so beams never cross.
      const pairs = [[dhaTermRef, dhaChipRef], [apartmentTermRef, apartmentChipRef], [budgetTermRef, budgetChipRef]];
      [...pairs].sort(([a], [b]) => center(rect(a)) - center(rect(b))).forEach(([, chip], n) => { chip.current.style.order = n; });
      const curve = (term, chip) => {
        const startX = center(rect(term));
        const endX = center(rect(chip));
        const startY = message.bottom - visual.top + 2;
        const endY = rect(chip).top - visual.top - 2;
        const bend = Math.max(12, (endY - startY) * .42);
        return `M ${startX} ${startY} C ${startX} ${startY + bend}, ${endX} ${endY - bend}, ${endX} ${endY}`;
      };
      const next = {
        width: visual.width,
        height: visual.height,
        dha: curve(dhaTermRef, dhaChipRef),
        apartment: curve(apartmentTermRef, apartmentChipRef),
        budget: curve(budgetTermRef, budgetChipRef),
      };
      if (active) setConnectors((current) => JSON.stringify(current) === JSON.stringify(next) ? current : next);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const observer = window.ResizeObserver ? new ResizeObserver(schedule) : null;
    elements.forEach((element) => observer?.observe(element));
    window.addEventListener("resize", schedule);
    measure();
    document.fonts?.ready.then(() => { if (active) schedule(); });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className="benefit-visual benefit-visual--enquiry" ref={visualRef}>
      <p className="benefit-ui-label">Ahmed’s message</p>
      <div className="benefit-message benefit-motion benefit-motion--message" ref={messageRef} lang="ur-Latn">
        <span className="benefit-term benefit-term--dha" ref={dhaTermRef}>DHA Phase 6</span> mein <span className="benefit-term benefit-term--apartment" ref={apartmentTermRef}>2-bed apartment</span> chahiye, budget <span className="benefit-term benefit-term--budget" ref={budgetTermRef}>3 crore</span> tak
      </div>
      <svg className="benefit-connector benefit-connector--enquiry" viewBox={connectors ? `0 0 ${connectors.width} ${connectors.height}` : undefined} aria-hidden="true" focusable="false">
        {connectors && <>
          <path className="benefit-path benefit-path--dha" d={connectors.dha} />
          <path className="benefit-path benefit-path--apartment" d={connectors.apartment} />
          <path className="benefit-path benefit-path--budget" d={connectors.budget} />
          <path className="benefit-beam benefit-beam--dha" d={connectors.dha} pathLength="100" />
          <path className="benefit-beam benefit-beam--apartment" d={connectors.apartment} pathLength="100" />
          <path className="benefit-beam benefit-beam--budget" d={connectors.budget} pathLength="100" />
        </>}
      </svg>
      <div className="benefit-chips">
        <span className="benefit-chip benefit-motion benefit-motion--dha-chip" ref={dhaChipRef}>DHA Phase 6</span>
        <span className="benefit-chip benefit-motion benefit-motion--apartment-chip" ref={apartmentChipRef}>2-bed</span>
        <span className="benefit-chip benefit-motion benefit-motion--budget-chip" ref={budgetChipRef}>3 crore</span>
      </div>
    </div>
  );
}

function BuyerBrief() {
  return (
    <div className="benefit-brief benefit-handoff-step benefit-handoff-step--shell">
      <h4 className="benefit-brief__title">Ahmed’s purchase enquiry</h4>
      <dl>
        <div className="benefit-handoff-step benefit-handoff-step--area"><dt>Area</dt><dd>DHA Phase 6</dd></div>
        <div className="benefit-handoff-step benefit-handoff-step--property"><dt>Property</dt><dd>2-bed apartment</dd></div>
        <div className="benefit-handoff-step benefit-handoff-step--budget"><dt>Budget</dt><dd>Up to PKR 3 crore</dd></div>
      </dl>
    </div>
  );
}

function HandoffVisual() {
  return (
    <div className="benefit-visual benefit-visual--handoff">
      <BuyerBrief />
      <div className="benefit-latest">
        <span className="benefit-ui-label benefit-handoff-step benefit-handoff-step--question-label">Latest question</span>
        <MessageBubble className="benefit-handoff-step benefit-handoff-step--question-bubble"><span lang="ur-Latn">Price final hai?</span></MessageBubble>
      </div>
      <p className="benefit-status benefit-status--reply benefit-handoff-step benefit-handoff-step--reply"><span />Needs human reply</p>
    </div>
  );
}

function ListingDraft() {
  return (
    <div className="benefit-draft benefit-motion benefit-motion--draft">
      <p className="benefit-ui-label">Listing draft</p>
      <strong className="benefit-detail benefit-detail--area">DHA Phase 6</strong>
      <span className="benefit-detail benefit-detail--property">2-bed apartment</span>
      <span className="benefit-detail benefit-detail--price">PKR 2.75 crore <span className="benefit-was">was 2.85</span></span>
      <p className="benefit-status benefit-status--draft benefit-motion benefit-motion--review"><span />Draft for agency review</p>
    </div>
  );
}

function ListingVisual() {
  return (
    <div className="benefit-visual benefit-visual--listings">
      <p className="benefit-ui-label">Staff update</p>
      <MessageBubble className="benefit-motion benefit-motion--staff-message"><span lang="ur-Latn">DHA 6 wala 2-bed ab 2.75 crore</span></MessageBubble>
      <Connector />
      <ListingDraft />
    </div>
  );
}

function VoiceVisual() {
  return (
    <div className="benefit-visual benefit-visual--voice">
      <p className="benefit-ui-label">Ahmed’s voice note</p>
      <div className="benefit-voice" aria-label={`Voice note, ${voiceNote.duration}`} role="img">
        <span className="benefit-voice__play" />
        <span className="benefit-voice__wave">{Array.from({ length: 18 }, (_, i) => <i key={i} />)}</span>
        <span className="benefit-voice__time">{voiceNote.duration}</span>
      </div>
      <Connector />
      <div className="benefit-draft">
        <p className="benefit-ui-label">Transcript</p>
        <p className="benefit-transcript" lang="ur-Latn">{voiceNote.transcript}</p>
        <p className="benefit-status benefit-status--draft"><span />Added to Ahmed’s brief</p>
      </div>
    </div>
  );
}

function MatchVisual() {
  return (
    <div className="benefit-visual benefit-visual--matching">
      <p className="benefit-ui-label">From your listings</p>
      <div className="benefit-draft benefit-match">
        <img src={listing.image} alt="" width="320" height="142" />
        <div>
          <strong>{listing.price}</strong>
          <span>{listing.title}</span>
          <span>{listing.area}</span>
        </div>
      </div>
      <p className="benefit-match__fit">Ahmed’s budget: up to PKR 3 crore</p>
      <p className="benefit-status benefit-status--draft"><span />Within budget</p>
    </div>
  );
}

// One visual per card in data/benefits.js, keyed by id.
export const visuals = { enquiries: EnquiryVisual, voice: VoiceVisual, matching: MatchVisual, handoff: HandoffVisual, listings: ListingVisual };
