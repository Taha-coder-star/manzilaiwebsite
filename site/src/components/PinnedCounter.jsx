import { useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import useCounterScroll from "../hooks/useCounterScroll";
import { captured, firstMessage } from "../data/counter";
import "../styles/PinnedCounter.css";

// Pinned on large screens: the count and the bars follow the scroll. Everywhere else it is static and finished.
export default function PinnedCounter() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef(null);
  const numRef = useRef(null);
  const total = captured.length;
  useCounterScroll(sectionRef, numRef, total, reducedMotion);

  return (
    <section className="counter" ref={sectionRef} style={{ "--n": total }} aria-labelledby="counter-title">
      <div className="counter__pin">
        <div className="counter__inner">
          <div className="counter__copy">
            <h2 id="counter-title" className="counter__title display">One message. Every detail your broker needs.</h2>
            <p className="counter__lede">
              Manzil AI picks the requirements out of the buyer’s WhatsApp message and hands your broker a structured summary, not a chat history.
            </p>
            <p className="counter__stat">
              {/* the digit counts with the scroll; screen readers get the final value once */}
              <span className="counter__num" ref={numRef} aria-hidden="true">{total}</span>
              <span className="counter__sr">{total}</span>
              <span className="counter__unit">details from one message</span>
            </p>
          </div>

          <figure className="counter__card">
            <p className="counter__msg">{firstMessage}</p>
            <ul className="counter__fields">
              {captured.map((f, i) => (
                <li key={f.key} style={{ "--i": i }}>
                  <span className="counter__label">{f.label}</span>
                  <span className="counter__value">{f.value}</span>
                  <span className="counter__bar" aria-hidden="true"><i /></span>
                </li>
              ))}
            </ul>
            <figcaption className="counter__caption">Ahmed’s enquiry, from the demo above.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
