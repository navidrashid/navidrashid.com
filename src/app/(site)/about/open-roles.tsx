"use client";

import { useEffect } from "react";

/** A link to /about#roles points at the folded list of roles. This unfolds it and keeps it in view while the page settles. */
export function OpenRoles() {
  useEffect(() => {
    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    const reveal = () => {
      if (window.location.hash !== "#roles") return;
      const details = document.getElementById("roles");
      if (!(details instanceof HTMLDetailsElement)) return;
      details.open = true;
      // Its slide-in effect would shift it while scrolling, so skip that here.
      details.style.animation = "none";
      details.scrollIntoView({ behavior: "instant", block: "start" });
    };
    const start = () => {
      stopped = false;
      reveal();
      // The page can still grow as fonts and pictures arrive. Settle again, unless the visitor has moved on.
      const again = () => {
        if (!stopped) reveal();
      };
      void document.fonts.ready.then(again);
      if (document.readyState !== "complete") window.addEventListener("load", again, { once: true });
    };

    start();
    window.addEventListener("hashchange", start);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    return () => {
      stop();
      window.removeEventListener("hashchange", start);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, []);

  return null;
}
