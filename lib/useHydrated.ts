import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False on the server and during hydration, so a form cannot be submitted before it works. */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
