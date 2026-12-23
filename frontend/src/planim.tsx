// Entry for /planim
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "./styles/tokens.css";
import "./styles/base.css";
import { Planim } from "./pages/Planim";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Planim />
  </StrictMode>,
);
