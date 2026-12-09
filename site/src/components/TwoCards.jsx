import { twoCards } from "../data/twoCards";
import "../styles/TwoCards.css";

export default function TwoCards() {
  return (
    <section className="duo" aria-labelledby="duo-title">
      <div className="duo__inner">
        <h2 id="duo-title" className="duo__title display">One assistant, both sides of the chat.</h2>
        <div className="duo__grid">
          {twoCards.map((c) => (
            <article key={c.id} className="duo__card" aria-labelledby={`duo-${c.id}`}>
              <p className="duo__kicker">{c.kicker}</p>
              <h3 id={`duo-${c.id}`} className="duo__name display">{c.title}</h3>
              <ul className="duo__list">
                {c.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
