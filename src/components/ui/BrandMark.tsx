import type { CSSProperties } from "react";
import mark from "../../assets/brand/mark-alpha.webp";

/**
 * Ankit's personal mark (the horned mask), drawn as a mask filled with the
 * current text colour, so it follows the theme: e.g. `text-accent` gives lime
 * on the dark theme and deep olive on the light one. Size it with classes
 * (`size-6`). Decorative unless a `label` is given.
 */
export default function BrandMark({ className = "", label }: { className?: string; label?: string }) {
  const style: CSSProperties = {
    maskImage: `url(${mark})`,
    WebkitMaskImage: `url(${mark})`,
    maskSize: "contain",
    WebkitMaskSize: "contain",
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  };
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`inline-block shrink-0 bg-current ${className}`}
      style={style}
    />
  );
}
