"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  // Tick just after each whole second, so displays change in step with the real clock.
  const schedule = () => {
    timer = setTimeout(() => {
      onTick();
      schedule();
    }, 1000 - (Date.now() % 1000) + 20);
  };
  schedule();
  // Background tabs slow timers down; catch up as soon as the tab is visible again.
  const onVisible = () => document.visibilityState === "visible" && onTick();
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

// The current time in whole seconds, updated every second. null while rendering on the server.
export function useSecondClock(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / 1000),
    () => null,
  );
}
