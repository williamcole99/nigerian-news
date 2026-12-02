"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import WhatsAppButton from "@/components/social/WhatsAppButton";
import s from "./WhatsAppBar.module.css";

// The bar shows once the reader has scrolled past the top of the page,
// except while the page's own join box (#join) is on screen.
function isVisible() {
  const box = document.getElementById("join");
  if (box) {
    const r = box.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return false;
  }
  return window.scrollY > 500;
}

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange, { passive: true });
  return () => {
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

// Sticky WhatsApp button along the bottom of the screen on phones (hidden on desktop).
export default function WhatsAppBar() {
  usePathname(); // re-check after moving to another page
  const show = useSyncExternalStore(subscribe, isVisible, () => false);

  return (
    <div className={`${s.bar} ${show ? s.show : ""}`} inert={!show}>
      <WhatsAppButton label="Join the WhatsApp community" trackingName="whatsapp_bar" className={s.cta} />
    </div>
  );
}
