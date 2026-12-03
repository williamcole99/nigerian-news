// Send an event to PostHog. Events fired before the library has loaded are queued and replayed once
// it is ready, so early video plays are not lost. Does nothing when analytics is off.
let flushTimer: ReturnType<typeof setInterval> | null = null;

function flushQueue() {
  const ph = window.posthog;
  if (!ph?.__loaded || !ph.capture || !window.__phQueue?.length) return;
  const queued = window.__phQueue;
  window.__phQueue = [];
  for (const [event, props] of queued) {
    try {
      ph.capture(event, props);
    } catch {
      // Keep going if one event fails.
    }
  }
}

function scheduleFlush() {
  if (flushTimer) return;
  flushTimer = setInterval(() => {
    flushQueue();
    if (!window.__phQueue?.length && flushTimer) {
      clearInterval(flushTimer);
      flushTimer = null;
    }
  }, 250);
}

export function track(event: string, props: Record<string, unknown> = {}) {
  try {
    const ph = window.posthog;
    if (ph?.__loaded && ph.capture) {
      ph.capture(event, props);
      return;
    }
    if (!window.__phQueue) window.__phQueue = [];
    if (window.__phQueue.length < 100) window.__phQueue.push([event, props]);
    scheduleFlush();
  } catch {
    // Analytics must never break the page.
  }
}
