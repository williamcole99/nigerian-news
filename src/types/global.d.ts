// PostHog's browser snippet puts itself on window (see src/components/layout/Analytics.tsx).
interface Window {
  posthog?: { capture?: (event: string, props?: Record<string, unknown>) => void };
}
