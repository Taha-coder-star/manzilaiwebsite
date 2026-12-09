import DemoLink from "./DemoLink";
import { DEMO_URL, PRIVACY_URL } from "../config";

const CLIENT_SIGN_IN = import.meta.env.VITE_CLIENT_SIGN_IN_ENABLED === "true";
import { Arrow } from "./Icons";
import mark from "../assets/manzil-mark-dark.svg";
import "../styles/HomepageClose.css";

const questions = [
  {
    title: "Can we use our agency’s WhatsApp number?",
    answer: "Manzil AI is designed to answer enquiries on your agency’s WhatsApp. In the demo, we’ll go through your current number and what setup would involve.",
  },
  {
    title: "How do our properties get into Manzil AI?",
    answer: "Manzil AI matches buyers to your agency’s listings. In the demo, we’ll discuss how to bring in your existing listings. Your staff can send listing updates over WhatsApp, which Manzil AI turns into drafts for agency review.",
  },
  {
    title: "When does my broker take over?",
    answer: "When a buyer needs a broker, for example to arrange a viewing, Manzil AI passes along the buyer’s requirements and latest question so the broker can pick up the conversation on WhatsApp.",
  },
  {
    title: "How do we get started, and what does it cost?",
    answer: "Request a demo on WhatsApp. We’ll walk through a buyer enquiry and broker handoff, then discuss setup and pricing for your agency.",
  },
];

export default function HomepageClose() {
  return (
    <div className="homepage-close">
      <section className="launch-faq" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title" className="launch-faq__title display">Getting started with Manzil AI</h2>
        <div className="launch-faq__items">
          {questions.map(({ title, answer }) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="launch-demo" aria-labelledby="launch-demo-title">
        <h2 id="launch-demo-title" className="launch-demo__title display">Your next enquiry,<br />handled on WhatsApp.</h2>
        <p className="launch-demo__lede">See how Manzil AI would handle an enquiry for your agency.</p>
        {/* same pair as the hero; .cta-row comes from Hero.css */}
        <div className="cta-row">
          <DemoLink />
          <a className="btn btn--ghost" href="#demo-video">
            Watch the demo (2:30) <Arrow />
          </a>
        </div>
      </section>
    </div>
  );
}

export function SiteFooter() {
  const contactUrl = DEMO_URL.split(/[?#]/, 1)[0];
  // Root-relative so the same footer works on /terms as well as the homepage.
  const columns = [
    { title: "Product", links: [["How it works", "/#how"], ["Features", "/#benefits"], ["Demo video", "/#demo-video"], ["FAQ", "/#faq"]] },
    { title: "Company", links: [["Team", "/#team"], ["Partners", "/#partners"]] },
    { title: "Legal", links: [["Terms and Conditions", "/terms"], PRIVACY_URL && ["Privacy policy", PRIVACY_URL]] },
    { title: "Contact", links: [contactUrl && ["WhatsApp", contactUrl], CLIENT_SIGN_IN && ["Client sign in", "/onboarding"]] },
  ].map((c) => ({ ...c, links: c.links.filter(Boolean) })).filter((c) => c.links.length);

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__about">
          <a className="brand" href="/#hero">
            <img src={mark} alt="" width="22" height="27" />
            <span>Manzil AI</span>
          </a>
          <p>The WhatsApp property assistant for real-estate agencies in Pakistan.</p>
        </div>
        <nav className="site-footer__cols" aria-label="Footer">
          {columns.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>
                {col.links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <p className="site-footer__legal">© {new Date().getFullYear()} Manzil AI. All rights reserved.</p>
    </footer>
  );
}
