import { useEffect } from "react";
import { SiteFooter } from "./HomepageClose";
import { termsMeta, termsSections } from "../data/terms";
import mark from "../assets/manzil-mark-dark.svg";
import "../styles/Navbar.css"; // shared .brand styles live here
import "../styles/Terms.css";

export default function Terms() {
  useEffect(() => { document.title = "Terms and Conditions · Manzil AI"; }, []);

  return (
    <>
      <a className="skip" href="#terms">Skip to content</a>
      <header className="terms-top">
        <div className="terms-top__inner">
          <a className="brand" href="/" aria-label="Manzil AI home">
            <img src={mark} alt="" width="22" height="27" />
            <span>Manzil AI</span>
          </a>
          <a className="terms-top__back" href="/">Back to home</a>
        </div>
      </header>
      <main id="terms" className="terms">
        <h1>{termsMeta.title}</h1>
        <p className="terms__status">{termsMeta.status}</p>
        {termsMeta.intro.map((p) => <p key={p}>{p}</p>)}
        <ol className="terms__sections">
          {termsSections.map((section) => (
            <li key={section.title}>
              <h2>{section.title}</h2>
              {section.body.map((p) => <p key={p}>{p}</p>)}
            </li>
          ))}
        </ol>
      </main>
      <SiteFooter />
    </>
  );
}
