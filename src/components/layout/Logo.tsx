import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** Path to the white-on-transparent client logo PNG. */
  src: string;
  /** width / height of the artwork. */
  ratio: number;
  /** Accessible name. Pass an empty string when purely decorative. */
  label?: string;
  /** Set the height (e.g. h-10) and colour (e.g. text-bone) here. */
  className?: string;
}

/**
 * The client's logo, drawn through a CSS mask so the original artwork can
 * take any colour (bone on obsidian, obsidian on ivory) without re-exporting.
 */
export function Logo({ src, ratio, label = "Rob Maletick Music", className }: LogoProps) {
  const style = { "--logo": `url(${src})`, aspectRatio: String(ratio) } as CSSProperties;
  return (
    <span
      className={cn("logo-mask", className)}
      style={style}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    />
  );
}
