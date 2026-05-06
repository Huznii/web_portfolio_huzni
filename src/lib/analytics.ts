// Lightweight wrapper around Plausible Analytics.
// Swap data-domain in index.html to your production domain.
declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number | boolean> }) => void;
  }
}

export const trackEvent = (
  event: string,
  props?: Record<string, string | number | boolean>,
) => {
  if (typeof window === "undefined") return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // no-op
  }
};
