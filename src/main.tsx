import { createRoot } from "react-dom/client";
import App from "./App";
import "./style.css";
import "./rare.css";
import "./fx.css";
{
  let seen = false;
  try {
    seen = !!sessionStorage.getItem("aureve-intro");
  } catch {
    /* storage unavailable */
  }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.dataset.intro = seen || calm ? "done" : "play";
}
createRoot(document.getElementById("root")!).render(<App />);
