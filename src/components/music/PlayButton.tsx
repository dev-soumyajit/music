"use client";

import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePlayer } from "./PlayerProvider";

interface PlayButtonProps {
  trackId: string;
  trackTitle: string;
  /** "disc" is the round icon button; "text" adds a label beside it. */
  variant?: "disc" | "text";
  className?: string;
}

/** Plays a specific track in the persistent player, reflecting live state. */
export function PlayButton({ trackId, trackTitle, variant = "text", className }: PlayButtonProps) {
  const { current, isPlaying, playTrack } = usePlayer();
  const active = current?.id === trackId && isPlaying;
  const Icon = active ? Pause : Play;

  return (
    <button
      type="button"
      onClick={() => playTrack(trackId)}
      aria-label={`${active ? "Pause" : "Play"} ${trackTitle}`}
      className={cn("group inline-flex items-center gap-4", className)}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-current transition-colors duration-500 group-hover:bg-ink group-hover:text-surface">
        <Icon className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
      </span>
      {variant === "text" ? (
        <span className="t-label" aria-hidden="true">
          {active ? "Pause" : "Play"}
        </span>
      ) : null}
    </button>
  );
}
