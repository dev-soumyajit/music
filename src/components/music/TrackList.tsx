"use client";

import { Pause, Play } from "lucide-react";
import { cn, formatDuration, pad2 } from "@/lib/utils";
import type { Track } from "@/types/content";
import { usePlayer } from "./PlayerProvider";

interface TrackListProps {
  tracks: Track[];
  /** Optional per-track secondary line (e.g. the release title). */
  subtitles?: Record<string, string>;
  /** "track" shows the album track number; "position" numbers the rows 1…n. */
  numbering?: "track" | "position";
  className?: string;
}

/** Editorial track listing; rows with self-hosted audio play in the persistent player. */
export function TrackList({ tracks, subtitles, numbering = "track", className }: TrackListProps) {
  const { current, isPlaying, playTrack } = usePlayer();

  return (
    <ol className={cn("border-t border-line", className)}>
      {tracks.map((track, position) => {
        const isCurrent = current?.id === track.id;
        const active = isCurrent && isPlaying;
        const playable = !!track.audioSrc;
        const Icon = active ? Pause : Play;
        const row = (
          <>
            <span className="t-numeral w-10 shrink-0 text-sm text-muted" aria-hidden="true">
              {active ? (
                <span className="eq text-accent" data-playing="true">
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                pad2(numbering === "track" ? (track.trackNumber ?? position + 1) : position + 1)
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span
                className={cn(
                  "t-h3 block truncate transition-colors duration-300",
                  isCurrent && "text-accent",
                )}
              >
                {track.title}
              </span>
              {subtitles?.[track.id] || track.composer ? (
                <span className="mt-1 block text-sm text-muted">
                  {[subtitles?.[track.id], track.composer && `Composed by ${track.composer}`]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              ) : null}
            </span>
            <span className="t-numeral shrink-0 text-sm text-muted">
              {formatDuration(track.duration)}
            </span>
            {playable ? (
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-surface">
                <Icon className="h-3 w-3" fill="currentColor" strokeWidth={0} aria-hidden="true" />
              </span>
            ) : null}
          </>
        );

        return (
          <li key={track.id} className="border-b border-line">
            {playable ? (
              <button
                type="button"
                onClick={() => playTrack(track.id)}
                aria-label={`${active ? "Pause" : "Play"} ${track.title}`}
                className="group flex w-full items-center gap-4 py-5 text-left md:gap-8 md:py-7"
              >
                {row}
              </button>
            ) : (
              <div className="flex items-center gap-4 py-5 md:gap-8 md:py-7">{row}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
