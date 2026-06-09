import Image, { type StaticImageData } from "next/image";
import { Lock } from "./icons";

/**
 * Presents a product screenshot inside a browser-style frame.
 *
 * The frame does double duty: it reads as premium product UI, AND its top
 * chrome bar + bottom mask cover the source screenshots' own brand chrome
 * ("Powered by AI Merge" / "LUMINA" / the top status row) so nothing
 * off-brand shows on a TetraNoodle page. Mask bands are sized as a percentage
 * of the image height, so they stay aligned at any width.
 */
type Theme = "light" | "dark";

const THEME: Record<
  Theme,
  { bar: string; border: string; pill: string; pillText: string; mask: string }
> = {
  light: {
    bar: "#ffffff",
    border: "rgba(9,9,11,0.08)",
    pill: "#f1f2f4",
    pillText: "#6b7280",
    mask: "#ffffff",
  },
  dark: {
    bar: "#0d0f13",
    border: "rgba(255,255,255,0.08)",
    pill: "rgba(255,255,255,0.06)",
    pillText: "#9aa0ac",
    mask: "#0b0d10",
  },
};

export function ScreenshotFrame({
  src,
  alt,
  theme = "light",
  url = "vault · your infrastructure",
  maskFooter = false,
  priority = false,
  sizes = "(min-width: 1024px) 900px, 100vw",
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  theme?: Theme;
  url?: string;
  maskFooter?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const t = THEME[theme];
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-border bg-surface-3 shadow-[var(--shadow-card-hover)] ${className}`}
    >
      <div className="relative overflow-hidden">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          priority={priority}
          placeholder="blur"
          className="block h-auto w-full select-none"
        />

        {/* Top chrome — covers the screenshot's native status/brand row */}
        <div
          className="absolute inset-x-0 top-0 flex h-[8.6%] items-center gap-3 px-3 sm:px-4"
          style={{ background: t.bar, borderBottom: `1px solid ${t.border}` }}
        >
          <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span
            className="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md px-2.5 py-1 text-[0.6875rem] font-medium"
            style={{ background: t.pill, color: t.pillText }}
          >
            <Lock className="h-3 w-3 shrink-0" />
            <span className="truncate">{url}</span>
          </span>
          <span className="w-9 shrink-0" aria-hidden="true" />
        </div>

        {/* Footer mask — hides the "Powered by …" strip on the light set */}
        {maskFooter && (
          <div
            className="absolute inset-x-0 bottom-0 h-[6%]"
            style={{
              background: `linear-gradient(to top, ${t.mask} 55%, transparent)`,
            }}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
}
