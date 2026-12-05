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
    const onPlay = () => {
      accrue();
      vs.playing = true;
      send("video_play", { position: Math.round(v.currentTime) });
    };
    const onPause = () => {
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
    const onVisibility = () => {
      if (document.visibilityState === "hidden") flush();
      else {
        vs.last = performance.now();
        vs.playing = !v.paused;
      }
    };

    v.addEventListener("play", onPlay);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnded);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", onVisibility);

    // Autoplay is only allowed while muted. Start muted, then try to turn the sound on as soon as it plays.
    v.muted = true;
    v.defaultMuted = true;
    let everPlayed = v.currentTime > 0;
    const tryPlay = () => {
      if (everPlayed || !v.paused) return;
      // Muted playback is the only kind every browser allows on load; sound is tried below.
      v.muted = true;
      const attempt = v.play();
      if (attempt?.catch) attempt.catch(() => {});
    };
    const markPlayed = () => {
      everPlayed = true;
    };
    const unmute = () => {
      if (!v.muted || v.paused) return;
      v.muted = false;
      // Safari may pause when unmuted without a gesture. If it does, keep playing muted.
      window.setTimeout(() => {
        if (v.paused && everPlayed) {
          v.muted = true;
          v.play()?.catch(() => {});
        }
      }, 400);
    };
    // Keep trying for a few seconds: the file is large and some browsers block the first attempt.
    const timers = [0, 300, 800, 1600, 3000].map((ms) => window.setTimeout(tryPlay, ms));
    const soundTimers = [600, 2500].map((ms) => window.setTimeout(unmute, ms));
    // If a browser still blocks playback, the first tap or key starts it with sound.
    const unlock = (event: Event) => {
      if (everPlayed) return;
      // The sound button handles its own toggle.
      const target = event.target as Element | null;
      if (target?.closest?.('[data-ph-capture-attribute-name="sound_toggle"]')) return;
      window.setTimeout(() => {
        if (everPlayed) return;
        v.muted = false;
        const attempt = v.play();
        if (attempt?.catch) {
          attempt.catch(() => {
            v.muted = true;
            v.play()?.catch(() => {});
          });
        }
      }, 150);
    };
    if (!v.paused) {
      markPlayed();
      onPlay(); // already autoplaying before this code ran
    } else tryPlay();
    v.addEventListener("play", markPlayed);
    v.addEventListener("canplay", tryPlay);
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("touchstart", unlock);
    window.addEventListener("click", unlock);
    window.addEventListener("keydown", unlock);

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("play", markPlayed);
      v.removeEventListener("canplay", tryPlay);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("click", unlock);
      window.removeEventListener("keydown", unlock);
      timers.forEach((t) => clearTimeout(t));
      soundTimers.forEach((t) => clearTimeout(t));
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", onVisibility);
      flush(); // leaving the page inside the site
    };
  }, [videoId]);

  function toggleSound() {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    // Turning the sound on carries on from the current spot; a paused video starts playing so it can be heard.
    if (!v.muted && v.paused) v.play()?.catch(() => {});
  }

  function togglePlay() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play()?.catch(() => {});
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
