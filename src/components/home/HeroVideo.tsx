"use client";

import { useEffect, useRef } from "react";
import Container from "@/components/ui/Container";
import { useMediaState } from "@/hooks/useMediaState";
import { track } from "@/lib/analytics";
import s from "./HeroVideo.module.css";

type Props = { src: string; poster: string; label: string; caption: string; videoId?: string };

// The lead video: autoplays muted, with play/pause and sound buttons, and sends viewing statistics.
export default function HeroVideo({ src, poster, label, caption, videoId = "hero" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const { playing, muted } = useMediaState(ref);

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
      accrue();
      vs.playing = false;
      send("video_pause", { position: Math.round(v.currentTime), seconds_watched: Math.round(vs.seconds) });
    };
    const onTime = () => {
      const dur = v.duration;
      if (!dur) return;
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

    // Browsers only autoplay muted video, and React does not always put `muted` in the server HTML.
    v.muted = true;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) v.pause();
    else if (!v.paused) onPlay(); // already autoplaying before this code ran
    else v.play()?.catch(() => {});

    return () => {
      v.removeEventListener("play", onPlay);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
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
          ref={ref}
          src={src}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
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
