"use client";

import {
  ChevronDown,
  ChevronUp,
  ListMusic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { cn, formatDuration } from "@/lib/utils";
import { usePlayer, type PlayerTrack } from "./PlayerProvider";

function Thumb({ track, className }: { track: PlayerTrack; className?: string }) {
  return (
    <span className={cn("relative block shrink-0 overflow-hidden bg-graphite", className)}>
      {track.cover ? (
        <Image src={track.cover.src} alt="" fill sizes="64px" className="object-cover" />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center font-serif text-lg italic text-brass">
          {track.releaseTitle.charAt(0)}
        </span>
      )}
    </span>
  );
}

const iconButton =
  "flex h-10 w-10 shrink-0 items-center justify-center text-bone/80 transition-colors duration-300 hover:text-brass disabled:opacity-40";

/**
 * Persistent music player. A slim bar docked to the bottom of the viewport
 * that can be minimized to a corner control, with an expandable queue.
 */
export function Player() {
  const {
    queue,
    current,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    volume,
    muted,
    error,
    toggle,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
    playTrack,
  } = usePlayer();
  const [minimized, setMinimized] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const queueId = useId();
  const queueRef = useRef<HTMLDivElement>(null);
  const queueButtonRef = useRef<HTMLButtonElement>(null);

  // The rest of the layout reserves space for the bar via --player-height.
  useEffect(() => {
    document.documentElement.style.setProperty("--player-height", minimized ? "0rem" : "4.25rem");
  }, [minimized]);

  // Close the queue on Escape or an outside click.
  useEffect(() => {
    if (!queueOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQueueOpen(false);
        queueButtonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (queueRef.current?.contains(target) || queueButtonRef.current?.contains(target)) return;
      setQueueOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [queueOpen]);

  if (!current) return null;

  const total = duration || current.duration || 0;
  const progress = total > 0 ? Math.min(100, (currentTime / total) * 100) : 0;
  const shownVolume = muted ? 0 : volume;
  const PlayIcon = isPlaying ? Pause : Play;
  const playLabel = isPlaying ? "Pause" : "Play";

  if (minimized) {
    return (
      <section
        aria-label="Music player"
        className="fixed bottom-4 right-4 z-[60] flex items-center gap-1 border border-bone/15 bg-obsidian/95 p-1.5 text-bone backdrop-blur-sm"
      >
        <Thumb track={current} className="h-10 w-10" />
        <button type="button" onClick={toggle} aria-label={`${playLabel} ${current.title}`} className={iconButton}>
          <PlayIcon className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setMinimized(false)}
          aria-label="Expand player"
          className={iconButton}
        >
          <ChevronUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    );
  }

  return (
    <section
      aria-label="Music player"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-bone/15 bg-obsidian/95 text-bone backdrop-blur-sm"
    >
      {/* Queue */}
      {queueOpen ? (
        <div
          ref={queueRef}
          id={queueId}
          data-lenis-prevent=""
          className="absolute bottom-full right-0 max-h-[60vh] w-full overflow-y-auto border border-b-0 border-bone/15 bg-obsidian sm:w-[26rem]"
        >
          <div className="flex items-center justify-between border-b border-bone/15 px-5 py-4">
            <h2 className="t-label text-brass">Queue — {queue.length} tracks</h2>
            <button
              type="button"
              onClick={() => setQueueOpen(false)}
              aria-label="Close queue"
              className={cn(iconButton, "-mr-2 h-8 w-8")}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <ol>
            {queue.map((track, i) => {
              const isCurrent = track.id === current.id;
              return (
                <li key={track.id} className="border-b border-bone/10 last:border-b-0">
                  <button
                    type="button"
                    onClick={() => playTrack(track.id)}
                    aria-current={isCurrent ? "true" : undefined}
                    aria-label={`${isCurrent && isPlaying ? "Pause" : "Play"} ${track.title}`}
                    className="flex w-full items-center gap-4 px-5 py-3 text-left transition-colors duration-300 hover:bg-bone/5"
                  >
                    <span className="t-numeral w-5 text-xs text-bone/50" aria-hidden="true">
                      {isCurrent ? (
                        <span className="eq text-brass" data-playing={isPlaying}>
                          <i />
                          <i />
                          <i />
                        </span>
                      ) : (
                        String(i + 1).padStart(2, "0")
                      )}
                    </span>
                    <Thumb track={track} className="h-10 w-10" />
                    <span className="min-w-0 flex-1">
                      <span className={cn("block truncate font-serif text-lg", isCurrent && "text-brass")}>
                        {track.title}
                      </span>
                      <span className="block truncate text-xs text-bone/60">{track.releaseTitle}</span>
                    </span>
                    <span className="t-numeral text-xs text-bone/60">{formatDuration(track.duration)}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      ) : null}

      {/* Mobile progress hairline (the full seek bar is shown from md up) */}
      <div className="absolute inset-x-0 top-0 h-px bg-bone/10 md:hidden" aria-hidden="true">
        <div className="h-full bg-brass" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex h-[4.25rem] items-center gap-3 px-3 md:gap-6 md:px-6">
        {/* Now playing */}
        <div className="flex min-w-0 flex-1 items-center gap-3 md:w-[28%] md:flex-none">
          <Thumb track={current} className="h-11 w-11" />
          <div className="min-w-0">
            <p className="truncate font-serif text-lg leading-tight">{current.title}</p>
            <p className="truncate text-xs text-bone/60" aria-live="polite">
              {error ?? (isLoading ? "Loading…" : `${current.artist} — ${current.releaseTitle}`)}
            </p>
          </div>
        </div>

        {/* Transport + seek */}
        <div className="flex items-center gap-1 md:flex-1 md:gap-4">
          <div className="flex items-center">
            <button type="button" onClick={previous} aria-label="Previous track" className={iconButton}>
              <SkipBack className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={toggle}
              aria-label={`${playLabel} ${current.title}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bone text-obsidian transition-colors duration-300 hover:bg-brass"
            >
              <PlayIcon className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </button>
            <button type="button" onClick={next} aria-label="Next track" className={iconButton}>
              <SkipForward className="h-4 w-4" fill="currentColor" strokeWidth={0} aria-hidden="true" />
            </button>
          </div>
          <div className="hidden flex-1 items-center gap-3 md:flex">
            <span className="t-numeral w-10 text-right text-xs text-bone/60">{formatDuration(currentTime)}</span>
            <input
              type="range"
              className="range"
              min={0}
              max={total || 1}
              step={1}
              value={Math.min(currentTime, total || 1)}
              onChange={(e) => seek(Number(e.target.value))}
              disabled={!duration}
              aria-label="Seek"
              aria-valuetext={`${formatDuration(currentTime)} of ${formatDuration(total)}`}
              style={{ "--fill": `${progress}%` } as CSSProperties}
            />
            <span className="t-numeral w-10 text-xs text-bone/60">{formatDuration(total)}</span>
          </div>
        </div>

        {/* Volume, queue, minimize */}
        <div className="flex items-center md:w-[24%] md:justify-end">
          <div className="hidden items-center lg:flex">
            <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"} aria-pressed={muted} className={iconButton}>
              {shownVolume === 0 ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <input
              type="range"
              className="range w-24"
              min={0}
              max={1}
              step={0.01}
              value={shownVolume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              aria-valuetext={`${Math.round(shownVolume * 100)}%`}
              style={{ "--fill": `${shownVolume * 100}%` } as CSSProperties}
            />
          </div>
          <button
            ref={queueButtonRef}
            type="button"
            onClick={() => setQueueOpen((o) => !o)}
            aria-label="Queue"
            aria-expanded={queueOpen}
            aria-controls={queueOpen ? queueId : undefined}
            className={cn(iconButton, queueOpen && "text-brass")}
          >
            <ListMusic className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setQueueOpen(false);
              setMinimized(true);
            }}
            aria-label="Minimize player"
            className={iconButton}
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
