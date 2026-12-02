"use client";

import { useCallback, useSyncExternalStore, type RefObject } from "react";

// Packed into one number so React can compare snapshots cheaply: bit 1 = playing, bit 2 = muted.
const PLAYING = 1;
const MUTED = 2;
const INITIAL = MUTED; // what the server renders: muted and not yet playing

// Whether a <video> or <audio> element is playing and whether it is muted, kept in sync with the element.
export function useMediaState(ref: RefObject<HTMLMediaElement | null>) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const el = ref.current;
      if (!el) return () => {};
      const events = ["play", "pause", "volumechange"] as const;
      events.forEach((e) => el.addEventListener(e, onChange));
      return () => events.forEach((e) => el.removeEventListener(e, onChange));
    },
    [ref],
  );
  const getSnapshot = () => {
    const el = ref.current;
    return el ? (el.paused ? 0 : PLAYING) | (el.muted ? MUTED : 0) : INITIAL;
  };
  const state = useSyncExternalStore(subscribe, getSnapshot, () => INITIAL);
  return { playing: (state & PLAYING) !== 0, muted: (state & MUTED) !== 0 };
}
