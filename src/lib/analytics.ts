// Send an event to PostHog if it has loaded. Does nothing when analytics is off.
export function track(event: string, props: Record<string, unknown> = {}) {
  const capture = window.posthog?.capture;
  if (typeof capture === "function") capture.call(window.posthog, event, props);
}
