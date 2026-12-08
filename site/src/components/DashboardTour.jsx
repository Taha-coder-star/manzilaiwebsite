import { useEffect, useRef, useState } from "react";
import DashboardPreview from "./DashboardPreview";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import { sidebar, leads } from "../data/demo";
import "../styles/DashboardTour.css";

// Which sample leads each sidebar view lists. Who is (un)assigned is tour-only sample data.
const items = [...sidebar.inbox, ...sidebar.team];
const views = [
  { id: "enquiries", leadIds: leads.map((l) => l.id) },
  { id: "followups", leadIds: leads.filter((l) => l.status === "follow").map((l) => l.id) },
  { id: "assigned", leadIds: ["ahmed", "sara", "bilal"] },
  { id: "unassigned", leadIds: ["ayesha"] },
].map((v) => {
  const item = items.find((i) => i.id === v.id);
  // the list must match the sidebar count (4/1/3/1), or the sample data contradicts itself
  console.assert(item && item.count === v.leadIds.length, `DashboardTour: "${v.id}" lists ${v.leadIds.length} leads`);
  return { ...v, label: item.label, count: item.count };
});

// Cycles through the views while in view: each pick button's progress bar is a CSS animation, and
// its animationend advances the tour (no timers). Hover or focus pauses it; a pick stops it.
export default function DashboardTour() {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(false);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(ref.current.querySelector(".tour__screen")); // the section is too tall for 40% on short screens
    return () => io.disconnect();
  }, []);

  const view = views[index];
  const cycling = !reducedMotion && !picked;

  return (
    <section
      className="tour" ref={ref} aria-labelledby="tour-title"
      data-cycling={cycling || undefined}
      data-paused={!inView || hover || focus || undefined}
      // mouse only: an emulated touch "hover" would pause the tour until the next tap elsewhere
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocus(false)}
    >
      <div className="tour__inner">
        <div className="tour__head">
          <h2 id="tour-title" className="tour__title display">Every lead, sorted before anyone opens a chat.</h2>
          <p className="tour__lede">
            A concept of how the enquiries Manzil AI collects could be laid out for your agency. Today the summaries reach your brokers on WhatsApp.
          </p>
        </div>

        <div className="tour__picks" role="group" aria-label="Dashboard views">
          {views.map((v, i) => (
            <button
              key={v.id} type="button" className="tour__pick" aria-pressed={i === index}
              onClick={() => { setIndex(i); setPicked(true); }}
              onAnimationEnd={() => setIndex((i + 1) % views.length)}
            >
              {v.label} <b>{v.count}</b>
            </button>
          ))}
        </div>

        <figure className="tour__screen">
          <DashboardPreview view={view.id} title={view.label} leadIds={view.leadIds} />
          <figcaption className="tour__caption">Concept view, not a live screen. Same sample leads as the demo above.</figcaption>
        </figure>
      </div>
    </section>
  );
}
