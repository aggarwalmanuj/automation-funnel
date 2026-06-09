"use client";

import type { ReactNode } from "react";
import { applyStore } from "./applyStore";

/**
 * Any button that opens the application modal. Styling is passed in so the same
 * trigger works as a hero CTA, header pill, or footer link.
 */
export function ApplyButton({
  children,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-haspopup="dialog"
      onClick={() => applyStore.open()}
    >
      {children}
    </button>
  );
}
