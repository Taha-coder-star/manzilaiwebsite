import { useLayoutEffect } from "react";

// Pinned only where a sideways rail has room. The hook sets `data-pinned` and FeatureRail.css keys off it,
// so without JS (or under reduced motion) the cards simply stack.
const PIN_QUERY = "(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/**
 * Scroll-linked sideways rail. The section is tall; its sticky pin holds the track, and the track's
 * translateX follows the scroll (written by ref in rAF, no React re-render).
 * `.rail__anchor` spans (one per card, the nav ids live on them) are placed in the section's own flow
 * at the scroll position where their card is in view, so ordinary #fragment links land on the card.
 */
export default function useRailScroll(sectionRef, trackRef) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const pin = track.parentElement.parentElement; // .rail__pin > .rail__clip > .rail__track
    const cards = [...track.children];
    const anchors = [...section.querySelectorAll(".rail__anchor")];
    const mq = window.matchMedia(PIN_QUERY);
    let maxShift = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!mq.matches) return;
      const r = section.getBoundingClientRect();
      const run = r.height - pin.offsetHeight;
      // how far sticky has pushed the pin down = scroll progress
      const p = run > 0 ? Math.max(0, Math.min(1, (pin.getBoundingClientRect().top - r.top) / run)) : 0;
      track.style.transform = `translateX(${(-p * maxShift).toFixed(1)}px)`;
    };

    const measure = () => {
      const pinned = mq.matches;
      section.toggleAttribute("data-pinned", pinned);
      track.style.transform = "";
      const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (pinned) {
        // the track's side padding is symmetric (= first card's offset); scrollWidth would drop the end padding
        const edge = cards[0].offsetLeft;
        const last = cards[cards.length - 1];
        maxShift = Math.max(0, last.offsetLeft + last.offsetWidth + edge - track.clientWidth);
        const run = section.offsetHeight - pin.offsetHeight;
        const stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
        // a fragment jump puts the anchor `pad` below the viewport top; solve for the pin progress that shows the card
        anchors.forEach((a, i) => {
          const p = maxShift ? Math.min(1, (cards[i].offsetLeft - edge) / maxShift) : 0;
          a.style.top = `${p * run + pad - stickyTop}px`;
        });
      } else {
        const top = section.getBoundingClientRect().top;
        anchors.forEach((a, i) => { a.style.top = `${cards[i].getBoundingClientRect().top - top}px`; });
      }
      update();
    };

    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = window.ResizeObserver ? new ResizeObserver(measure) : null;
    observer?.observe(track);
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
      section.removeAttribute("data-pinned");
      track.style.transform = "";
    };
  }, [sectionRef, trackRef]);
}
