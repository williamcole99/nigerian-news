// PostHog's browser snippet puts itself on window (see src/components/layout/Analytics.tsx).
interface Window {
  posthog?: {
    capture?: (event: string, props?: Record<string, unknown>) => void;
    __loaded?: boolean;
  };
  // Events sent before PostHog finishes loading, replayed once it does.
  __phQueue?: Array<[string, Record<string, unknown>]>;
}
