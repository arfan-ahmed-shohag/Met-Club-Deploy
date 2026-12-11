import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./routes/router.tsx";
import { Toaster } from "react-hot-toast";
import { getStoredLocale } from "./utils/language";
import { recordSiteVisit } from "./utils/visitTracker";
import { getAuthSnapshot } from "./lib/authSession";
import { restoreSession } from "./lib/sessionRestore";
import "sweetalert2/dist/sweetalert2.min.css";

const htmlElement = document.documentElement;
htmlElement.lang = getStoredLocale();

const nukeDarkReader = () => {
  if (
    htmlElement.hasAttribute("data-darkreader-mode") ||
    htmlElement.hasAttribute("data-darkreader-scheme") ||
    htmlElement.hasAttribute("data-darkreader-proxy-injected")
  ) {
    htmlElement.removeAttribute("data-darkreader-mode");
    htmlElement.removeAttribute("data-darkreader-scheme");
    htmlElement.removeAttribute("data-darkreader-proxy-injected");
  }

  const darkReaderStyles = document.querySelectorAll(
    "style.darkreader, .darkreader",
  );
  if (darkReaderStyles.length > 0) {
    darkReaderStyles.forEach((style) => style.remove());
  }
};

nukeDarkReader();
recordSiteVisit();
// The access token is kept only in memory: restore the session from the
// refresh cookie when this browser was signed in.
if (getAuthSnapshot().isRestoring) void restoreSession();

const observer = new MutationObserver(() => {
  nukeDarkReader();
});

observer.observe(htmlElement, { attributes: true });
observer.observe(document.head, { childList: true });

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Toaster />
  </StrictMode>,
);
