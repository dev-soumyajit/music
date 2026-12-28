import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/layout/PageTransition";
import { cn } from "@/lib/utils";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  /** "line" is a text link with a travelling arrow; "frame" is a bordered call to action. */
  variant?: "line" | "frame" | "solid";
  /** Opens in a new tab with an external-link arrow. */
  external?: boolean;
  /** Triggers a file download instead of navigation. */
  download?: boolean;
  className?: string;
}

const variants = {
  line: "gap-3 pb-1 link-wipe",
  frame:
    "gap-4 border border-current px-7 py-4 transition-colors duration-500 hover:bg-ink hover:text-surface",
  solid:
    "gap-4 border border-accent bg-accent px-7 py-4 text-surface transition-colors duration-500 hover:bg-transparent hover:text-accent",
};

/** The site's single call-to-action style, for internal, external and download links. */
export function ArrowLink({
  href,
  children,
  variant = "line",
  external = false,
  download = false,
  className,
}: ArrowLinkProps) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  const classes = cn("group t-label inline-flex items-center", variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      <Icon
        className={cn(
          "h-4 w-4 transition-transform duration-500 ease-out",
          external ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5" : "group-hover:translate-x-1.5",
        )}
        aria-hidden="true"
      />
    </>
  );

  if (external || download) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: true } : {})}
      >
        {content}
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
      </a>
    );
  }

  return (
    <TransitionLink href={href} className={classes}>
      {content}
    </TransitionLink>
  );
}
