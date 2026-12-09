import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.css";

const isOnboarding = /^\/onboarding\/?$/.test(window.location.pathname);
const isReviewQueue = /^\/onboarding-review\/?$/.test(window.location.pathname);
// Dark theme is homepage-only (plan.md D2); set before render so there is no light flash.
if (!isOnboarding && !isReviewQueue) document.documentElement.classList.add("home");
const isTerms = /^\/terms\/?$/.test(window.location.pathname);
const Onboarding = lazy(() => import("./components/Onboarding"));
const ManzilReviewQueue = lazy(() => import("./components/ManzilReviewQueue"));
const Terms = lazy(() => import("./components/Terms"));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {isOnboarding || isReviewQueue ? (
      <Suspense fallback={<main aria-busy="true">Loading client setup…</main>}>
        {isReviewQueue ? <ManzilReviewQueue /> : <Onboarding />}
      </Suspense>
    ) : isTerms ? (
      <Suspense fallback={<main aria-busy="true" />}><Terms /></Suspense>
    ) : <App />}
  </StrictMode>
);
