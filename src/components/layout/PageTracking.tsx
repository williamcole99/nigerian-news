"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/lib/analytics";

// Sends two convenience events so the dashboard does not need raw session math:
// - unique_visitor: once per browser per day
// - bounce: left within 10 seconds, on the first page of the session, without interacting
const SESSION_KEY = "nn_session";
const DAY_KEY = "nn_visit_day";
const SESSION_GAP = 30 * 60 * 1000;

export default function PageTracking() {
  const pathname = usePathname();

  useEffect(() => {
    const now = Date.now();
    let session = { start: now, views: 0 };
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) session = JSON.parse(raw);
    } catch {
      // session storage can be blocked; keep the in-memory session
    }
    if (now - session.start > SESSION_GAP) session = { start: now, views: 0 };
    session.views += 1;
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // ignore
    }

    try {
      const today = new Date().toISOString().slice(0, 10);
      if (localStorage.getItem(DAY_KEY) !== today) {
        localStorage.setItem(DAY_KEY, today);
        track("unique_visitor", { path: pathname, day: today });
      }
    } catch {
      // ignore
    }

    let engaged = false;
    let sent = false;
    const markEngaged = () => {
      engaged = true;
    };
    const listeners = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
    listeners.forEach((name) => window.addEventListener(name, markEngaged, { passive: true }));

    const leave = () => {
      if (sent) return;
      sent = true;
      const seconds = Math.round((Date.now() - now) / 1000);
      if (session.views <= 1 && !engaged && seconds < 10) {
        track("bounce", { path: pathname, seconds });
      }
    };

    window.addEventListener("pagehide", leave);
    return () => {
      listeners.forEach((name) => window.removeEventListener(name, markEngaged));
      window.removeEventListener("pagehide", leave);
      leave();
    };
  }, [pathname]);

  return null;
}
