import { useEffect } from "react";

// Keep in sync with the pinned rule in PinnedCounter.css.
const PIN_QUERY = "(min-width: 901px) and (min-height: 700px)";

/**
 * Scroll-linked progress for the pinned counter. Writes a 0..1 `--cp` on the section and the
 * counted digit by ref inside requestAnimationFrame, so scrolling never re-renders React.
 * Unpinned layouts, reduced motion and cleanup all fall back to the CSS default: the finished state.
 */
export default function useCounterScroll(sectionRef, numRef, total, disabled) {
  useEffect(() => {
    const section = sectionRef.current;
    const num = numRef.current;
    if (!section || !num || disabled) return undefined;
    const pin = section.firstElementChild;
    const mq = window.matchMedia(PIN_QUERY);

    const reset = () => {
      section.style.removeProperty("--cp");
      num.textContent = String(total);
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      if (!mq.matches) return reset();
      const r = section.getBoundingClientRect();
      const pinBox = pin.getBoundingClientRect();
      const travel = r.height - pinBox.height;
      // how far sticky has pushed the pin down = scroll progress; fill over 80%, hold the end for the rest
      const p = Math.max(0, Math.min(1, (pinBox.top - r.top) / (travel * 0.8)));
      section.style.setProperty("--cp", p.toFixed(3));
      num.textContent = String(Math.min(total, Math.floor(p * total + 1e-6)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reset();
    };
  }, [sectionRef, numRef, total, disabled]);
}
