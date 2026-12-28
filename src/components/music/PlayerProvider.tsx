"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/** A track flattened with the release details the player needs to display. */
export interface PlayerTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  duration?: number;
  releaseTitle: string;
  releaseSlug: string;
  cover?: { src: string; blurDataURL?: string };
}

interface PlayerState {
  queue: PlayerTrack[];
  current: PlayerTrack | undefined;
  currentIndex: number;
  /** True only while the audio element is actually playing. */
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  error: string | null;
}

interface PlayerActions {
  /** Plays the given track, or toggles play/pause if it is already current. */
  playTrack: (id: string) => void;
  toggle: () => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
}

const PlayerContext = createContext<(PlayerState & PlayerActions) | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}

/**
 * Owns the single <audio> element for the whole site. Mounted in the public
 * layout, so playback continues across page navigation. Nothing is loaded or
 * played until the visitor presses play, and `isPlaying` only ever mirrors
 * real audio-element events.
 */
export function PlayerProvider({ queue, children }: { queue: PlayerTrack[]; children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const loadedId = useRef<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const current = queue[currentIndex];

  const start = useCallback(
    (index: number) => {
      const audio = audioRef.current;
      const track = queue[index];
      if (!audio || !track) return;
      setError(null);
      if (loadedId.current !== track.id) {
        audio.src = track.src;
        loadedId.current = track.id;
        setCurrentTime(0);
        setDuration(track.duration ?? 0);
      }
      setCurrentIndex(index);
      setIsLoading(true);
      audio.play().catch((err: unknown) => {
        setIsLoading(false);
        // AbortError just means another play/pause superseded this one.
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("This track could not be played.");
      });
    },
    [queue],
  );

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    start(currentIndex);
  }, [currentIndex, start]);

  const playTrack = useCallback(
    (id: string) => {
      const index = queue.findIndex((t) => t.id === id);
      if (index === -1) return;
      if (index === currentIndex && loadedId.current === id) {
        toggle();
        return;
      }
      start(index);
    },
    [currentIndex, queue, start, toggle],
  );

  const next = useCallback(() => {
    if (queue.length === 0) return;
    start((currentIndex + 1) % queue.length);
  }, [currentIndex, queue.length, start]);

  const previous = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || queue.length === 0) return;
    // Like every hardware player: restart the track first, then step back.
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    start((currentIndex - 1 + queue.length) % queue.length);
  }, [currentIndex, queue.length, start]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.min(Math.max(0, seconds), audio.duration);
    setCurrentTime(audio.currentTime);
  }, []);

  const setVolume = useCallback((value: number) => {
    const v = Math.min(1, Math.max(0, value));
    setVolumeState(v);
    setMuted(v === 0);
  }, []);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  // Mirror real element state — never assume playback succeeded.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlay = () => {
      setIsPlaying(true);
      setIsLoading(false);
    };
    const onPause = () => setIsPlaying(false);
    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
    };
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => setIsLoading(false);
    const onError = () => {
      setIsPlaying(false);
      setIsLoading(false);
      setError("This track could not be loaded.");
    };
    audio.addEventListener("play", onPlay);
    audio.addEventListener("playing", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("durationchange", onMeta);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("canplay", onCanPlay);
    audio.addEventListener("error", onError);
    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("playing", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("durationchange", onMeta);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("canplay", onCanPlay);
      audio.removeEventListener("error", onError);
    };
  }, []);

  // Advance through the queue; stop after the final track.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => {
      if (currentIndex < queue.length - 1) start(currentIndex + 1);
      else setIsPlaying(false);
    };
    audio.addEventListener("ended", onEnded);
    return () => audio.removeEventListener("ended", onEnded);
  }, [currentIndex, queue.length, start]);

  // Lock-screen / hardware media keys.
  useEffect(() => {
    if (typeof navigator === "undefined" || !("mediaSession" in navigator) || !current) return;
    if (loadedId.current !== current.id) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.title,
      artist: current.artist,
      album: current.releaseTitle,
      artwork: current.cover ? [{ src: current.cover.src }] : [],
    });
    navigator.mediaSession.setActionHandler("play", toggle);
    navigator.mediaSession.setActionHandler("pause", toggle);
    navigator.mediaSession.setActionHandler("nexttrack", next);
    navigator.mediaSession.setActionHandler("previoustrack", previous);
  }, [current, isPlaying, next, previous, toggle]);

  const value = useMemo(
    () => ({
      queue,
      current,
      currentIndex,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      muted,
      error,
      playTrack,
      toggle,
      next,
      previous,
      seek,
      setVolume,
      toggleMute,
    }),
    [
      queue,
      current,
      currentIndex,
      isPlaying,
      isLoading,
      currentTime,
      duration,
      volume,
      muted,
      error,
      playTrack,
      toggle,
      next,
      previous,
      seek,
      setVolume,
      toggleMute,
    ],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio ref={audioRef} preload="none" />
    </PlayerContext.Provider>
  );
}
