import { cn } from "@/lib/utils";

interface SectionLabelProps {
  /** Two-digit running number, e.g. "02". */
  index?: string;
  children: React.ReactNode;
  className?: string;
}

/** Small uppercase eyebrow that introduces a section: "02 — The Artist". */
export function SectionLabel({ index, children, className }: SectionLabelProps) {
  return (
    <p className={cn("t-label flex items-center gap-4 text-accent", className)}>
      {index ? <span className="t-numeral">{index}</span> : null}
      <span className="h-px w-10 bg-current" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}
