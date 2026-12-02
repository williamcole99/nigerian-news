"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useSecondClock } from "@/hooks/useSecondClock";
import { readJSON, writeJSON } from "@/lib/storage";
import s from "./Countdown.module.css";

// The countdown's state is kept in localStorage under this key, so a reload
// picks up from the saved end time instead of starting over.
const STORAGE_KEY = "countdown";
type Saved = { target: string; endsAt: number; remaining: number; savedAt: number };

const UNITS = ["Days", "Hours", "Mins", "Secs"] as const;

function split(seconds: number) {
  return [seconds / 86400, (seconds % 86400) / 3600, (seconds % 3600) / 60, seconds % 60].map((n) =>
    String(Math.floor(n)).padStart(2, "0"),
  );
}

// End time from storage when it was saved for this same target, so changing the date in code still takes effect.
function resolveEnd(target: string) {
  const fallback = new Date(target).getTime();
  if (typeof window === "undefined") return fallback;
  const saved = readJSON<Saved>(STORAGE_KEY);
  return saved && saved.target === target && Number.isFinite(saved.endsAt) ? saved.endsAt : fallback;
}

// Runs as soon as the countdown's HTML arrives, before the rest of the page's scripts load,
// so a reload shows the right numbers straight away instead of "--".
const PAINT_SCRIPT = `(function(){try{
var el=document.currentScript.previousElementSibling,t=el.getAttribute('data-target'),end=new Date(t).getTime();
try{var s=JSON.parse(localStorage.getItem(${JSON.stringify(STORAGE_KEY)})||'null');if(s&&s.target===t&&isFinite(s.endsAt))end=s.endsAt;}catch(e){}
var l=Math.max(0,Math.floor((end-Date.now())/1000)),v=[l/86400,l%86400/3600,l%3600/60,l%60],b=el.querySelectorAll('[data-unit]');
for(var i=0;i<b.length;i++)b[i].textContent=String(Math.floor(v[i])).padStart(2,'0');
}catch(e){}})();`;

type Props = { target: string; label: string; children: ReactNode };

// Days, hours, minutes and seconds until `target` (an ISO date with time zone), ticking every second.
export default function Countdown({ target, label, children }: Props) {
  const now = useSecondClock();
  const endsAt = useMemo(() => resolveEnd(target), [target]);
  const remaining = now === null ? null : Math.max(0, Math.floor(endsAt / 1000) - now);

  useEffect(() => {
    if (remaining !== null) writeJSON(STORAGE_KEY, { target, endsAt, remaining, savedAt: Date.now() } satisfies Saved);
  }, [target, endsAt, remaining]);

  // The paint script only matters when the page comes from the server. When the home page is reached
  // by clicking a link inside the site, React would add the tag without running it, so it is left out.
  const [withPaintScript] = useState(
    () => typeof document === "undefined" || document.querySelector("script[data-countdown-paint]") !== null,
  );

  const values = remaining === null ? UNITS.map(() => "--") : split(remaining);

  return (
    <>
      <div className={s.count} role="group" aria-label={label} data-target={target}>
        <p className={s.note}>{children}</p>
        <div className={s.cd} aria-live="off">
          {UNITS.map((name, i) => (
            <div key={name} className={s.unit}>
              <b data-unit suppressHydrationWarning>
                {values[i]}
              </b>
              <small>{name}</small>
            </div>
          ))}
        </div>
      </div>
      {withPaintScript && <script data-countdown-paint dangerouslySetInnerHTML={{ __html: PAINT_SCRIPT }} />}
    </>
  );
}
