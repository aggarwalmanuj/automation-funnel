"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny shared store so any trigger (header, hero, final CTA, footer) can open
 * the single mounted <ApplyModal>. Module-level state is shared across the
 * client bundle — no context provider or external dependency required.
 */
let open = false;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

export const applyStore = {
  open() {
    open = true;
    emit();
  },
  close() {
    open = false;
    emit();
  },
  isOpen() {
    return open;
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
};

export function useApplyOpen() {
  return useSyncExternalStore(
    applyStore.subscribe,
    () => open,
    () => false
  );
}
