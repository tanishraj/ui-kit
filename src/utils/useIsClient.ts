import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

/**
 * `false` on the server and during hydration, `true` afterwards. Client-only
 * output (portals, `document` lookups) gated on it matches the server HTML on
 * the first client render, so hydration doesn't fail. Renders that are not
 * hydrating get `true` straight away.
 */
export function useIsClient() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
