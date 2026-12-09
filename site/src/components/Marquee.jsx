import { useState } from "react";
import "../styles/Marquee.css";

const words = ["Enquiries", "Listings", "Viewings", "Voice notes", "Brokers", "Agencies"];

// One copy holds the words twice so it is wider than any screen; the track animates by one copy (-50%).
function Copy({ hidden }) {
  return (
    <ul className="marquee__copy" aria-hidden={hidden || undefined}>
      {[...words, ...words].map((w, i) => (
        <li key={i} aria-hidden={i >= words.length || undefined}>{w}</li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`marquee${paused ? " is-paused" : ""}`} aria-label="What Manzil AI handles">
      <div className="marquee__row">
        <div className="marquee__track">
          <Copy />
          <Copy hidden />
        </div>
      </div>
      <div className="marquee__row marquee__row--outline" aria-hidden="true">
        <div className="marquee__track">
          <Copy />
          <Copy />
        </div>
      </div>
      <button type="button" className="marquee__toggle" onClick={() => setPaused((p) => !p)}>
        {paused ? "Play" : "Pause"} motion
      </button>
    </section>
  );
}
