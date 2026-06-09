"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Stagger delay in ms applied once the element enters the viewport. */
  delay?: number;
  /** Render children without the wrapper participating in layout. */
  id?: string;
};

/**
 * Motion intent: a quiet, single fade-and-rise as a block enters the viewport.
 * It confirms "new content has arrived" and guides the eye down the page without
 * demanding attention. Content is visible by default (SSR / no-JS); the hidden
 * initial state only applies once `.js` is on <html>, and is fully disabled
 * under prefers-reduced-motion (handled in CSS).
 */
export function Reveal({
  children,
  as,
  className = "",
  delay = 0,
  id,
}: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref} id={id} className={`reveal ${className}`.trim()}>
      {children}
    </Tag>
  );
}
