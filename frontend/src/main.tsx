import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Fonts are bundled with the site (no Google Fonts request, Turkish characters included)
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";

import "./styles/tokens.css";
import "./styles/base.css";
import App from "./App";
import { faqs } from "./content";

// FAQ rich results: structured data built from the same content as the page
const ld = document.createElement("script");
ld.type = "application/ld+json";
ld.textContent = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
document.head.appendChild(ld);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
