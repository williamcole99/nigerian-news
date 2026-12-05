"use client";

import { useCallback, useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import { useMediaState } from "@/hooks/useMediaState";
import { track } from "@/lib/analytics";
import s from "./HeroVideo.module.css";

type Props = { src: string; poster: string; label: string; caption: string; videoId?: string };

// The lead video: autoplays muted, with play/pause and sound buttons, and sends viewing statistics.
export default function HeroVideo({ src, poster, label, caption, videoId = "hero" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const { playing, muted } = useMediaState(ref);

  // Stable so React does not replay the video on every state render (which would undo a pause).
  const setRef = useCallback((el: HTMLVideoElement | null) => {
    ref.current = el;
    if (!el) return;
    el.muted = true;
    el.defaultMuted = true;
    el.playsInline = true;
    const attempt = el.play();
    if (attempt?.catch) attempt.catch(() => {});
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;

    // Engagement tracking: play, pause, 25/50/75/100% progress, and time watched when the reader leaves.
    const vs = { seconds: 0, last: 0, playing: false, finished: false, marks: {} as Record<number, boolean>, pos: 0 };
    let lastFlush = 0;
    const send = (event: string, props: Record<string, unknown>) => track(event, { video_id: videoId, ...props });
    const accrue = () => {
      const now = performance.now();
      if (vs.playing && vs.last) vs.seconds += (now - vs.last) / 1000;
      vs.last = now;
    };
    // One video_play per start. A start can be counted twice: by the mount check below and
    // again by its `play` event if that is still queued, so the second one is skipped.
    // A pause closes the start, so the next play counts again.
    let startCounted = false;
    const onPlay = () => {
      if (startCounted) return;
      startCounted = true;
      accrue();
      vs.playing = true;
      send("video_play", { position: Math.round(v.currentTime) });
    };
    const onPause = () => {
      startCounted = false;
      if (v.currentTime > 0) everPlayed = true;
      accrue();
      vs.playing = false;
      send("video_pause", { position: Math.round(v.currentTime), seconds_watched: Math.round(vs.seconds) });
    };
    const onTime = () => {
      const dur = v.duration;
      if (!dur) return;
      if (v.currentTime > 0) everPlayed = true;
      if (v.currentTime + 1 < vs.pos) {
        vs.marks = {}; // looped or rewound
        vs.finished = false;
      }
      vs.pos = v.currentTime;
      const pct = Math.round((v.currentTime / dur) * 100);
      for (const m of [25, 50, 75, 100]) {
        if (pct >= m && !vs.marks[m]) {
          vs.marks[m] = true;
          send("video_progress", { percent: m, position: Math.round(v.currentTime), seconds_watched: Math.round(vs.seconds) });
        }
      }
      if (pct >= 100 && !vs.finished) {
        vs.finished = true;
        send("video_finish", {
          percent_watched: 100,
          duration: Math.round(dur),
          seconds_watched: Math.round(vs.seconds),
        });
      }
    };
    const onEnded = () => {
      if (vs.finished) return;
      vs.finished = true;
      accrue();
      const dur = v.duration || 0;
      send("video_finish", {
        percent_watched: 100,
        duration: Math.round(dur),
        seconds_watched: Math.round(vs.seconds),
      });
    };
    const flush = () => {
      const now = Date.now();
      if (now - lastFlush < 1000) return;
      lastFlush = now;
      accrue();
      vs.playing = false;
      const pct = v.duration ? Math.round((v.currentTime / v.duration) * 100) : 0;
      send("video_leave", { percent_watched: pct, position: Math.round(v.currentTime), seconds_watched: Math.round(vs.seconds) });
    };

    // Autoplay is only allowed while muted. Never unmute on our own: on cheap
    // Android WebViews unmuting pauses the element, which is what made playback
    // fail under load. Sound stays a manual button.
    let everPlayed = v.currentTime > 0 || !v.paused;
    const started = () => {
      everPlayed = true;
      window.clearInterval(retry);
    };
    const tryPlay = () => {
      if (everPlayed) return;
      if (!v.muted) v.muted = true;
      v.playsInline = true;
      const attempt = v.play();
      if (attempt?.catch) attempt.catch(() => {});
    };
    // Some browsers reject the first call and some stall while the file buffers.
    // Keep retrying cheaply until the element is genuinely playing.
    const retry = window.setInterval(tryPlay, 500);
    const stopRetry = window.setTimeout(() => window.clearInterval(retry), 30_000);

    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
      else {
        vs.last = performance.now();
        vs.playing = !v.paused;
        tryPlay();
      }
    };
    const onPageShow = () => tryPlay();
    // If a browser still refuses, the first interaction starts it (still muted).
    const unlock = (event: Event) => {
      if (everPlayed) return;
      // The sound button handles its own toggle.
      const target = event.target as Element | null;
      if (target?.closest?.('[data-ph-capture-attribute-name="sound_toggle"]')) return;
      tryPlay();
    };

    v.addEventListener("play", onPlay);
    v.addEventListener("playing", started);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnded);
    for (const e of ["loadedmetadata", "loadeddata", "canplay", "canplaythrough", "stalled", "waiting"] as const) {
      v.addEventListener(e, tryPlay);
    }
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("pagehide", flush);
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("click", unlock);
    window.addEventListener("keydown", unlock);
    window.addEventListener("scroll", unlock, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    v.muted = true;
    v.defaultMuted = true;
    // The server HTML has `autoplay` and setRef calls play() during commit, so playback has
    // usually started before the `play` listener above existed and its event is already gone.
    // Count that start from the element's state; no event can slip in between, since this all
    // runs in one task.
    if (!v.paused) onPlay();
    else if (v.currentTime > 0) send("video_play", { position: Math.round(v.currentTime) }); // started and stopped already
    tryPlay();

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("playing", started);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
      for (const e of ["loadedmetadata", "loadeddata", "canplay", "canplaythrough", "stalled", "waiting"] as const) {
        v.removeEventListener(e, tryPlay);
      }
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("pagehide", flush);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("scroll", unlock);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearInterval(retry);
      window.clearTimeout(stopRetry);
      flush(); // leaving the page inside the site
    };
  }, [videoId]);

  function toggleSound() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    // Turning the sound on carries on from the current spot; a paused video starts playing so it can be heard.
    // If unmuting is refused, fall back to muted playback so the video never sits paused.
    if (v.paused) resume();
  }

  function resume() {
    const v = ref.current;
    if (!v) return;
    const attempt = v.play();
    if (attempt?.catch) {
      attempt.catch(() => {
        v.muted = true;
        v.play()?.catch(() => {});
      });
    }
  }

  function togglePlay() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) resume();
    else v.pause();
  }

  return (
    <Container as="figure" className={s.lead}>
      <div className={s.vid}>
        <video
          ref={setRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          x5-playsinline="true"
          x5-video-player-type="h5"
          preload="auto"
          aria-label={label}
          onClick={togglePlay}
          data-ph-capture-attribute-name="video_click"
        />
        <button
          className={s.play}
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          data-ph-capture-attribute-name="video_play_toggle"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {playing ? <path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z" /> : <path d="M8 5.5v13l10.5-6.5z" />}
          </svg>
        </button>
        <button
          className={s.snd}
          type="button"
          onClick={toggleSound}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          aria-pressed={!muted}
          data-ph-capture-attribute-name="sound_toggle"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M11 5 6 9H2v6h4l5 4V5z" />
            {muted ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.4 8.6a5 5 0 0 1 0 6.8M18.2 5.8a9 9 0 0 1 0 12.4" />}
          </svg>
          <span>{muted ? "Tap for sound" : "Sound on"}</span>
        </button>
      </div>
      <figcaption>{caption}</figcaption>
    </Container>
  );
}
