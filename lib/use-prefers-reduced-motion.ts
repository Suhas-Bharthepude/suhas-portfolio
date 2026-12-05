import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

// Never notifies: like motion's useReducedMotion, the preference is read once
// per page load rather than tracked live.
const subscribe = () => () => {};
const getSnapshot = () => window.matchMedia(QUERY).matches;
const getServerSnapshot = () => false;

/**
 * Hydration-safe reduced-motion preference.
 *
 * motion's useReducedMotion reads the media query during the first client
 * render, so under reduced motion the client's first render differs from the
 * server HTML and hydration fails. This returns false on the server and during
 * hydration (so both render identical markup), then the real preference
 * immediately after hydration.
 *
 * Because the value can flip to true after mount, a reduced-motion branch must
 * set the final visual state itself (for example animate to the end values
 * with duration 0, or remount via key) rather than relying on `initial`,
 * which only applies on first mount.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
