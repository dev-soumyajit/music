import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { Player } from "@/components/music/Player";
import { PlayerProvider, type PlayerTrack } from "@/components/music/PlayerProvider";
import {
  getBrandAssets,
  getMedia,
  getPlayableTracks,
  getReleases,
  getSiteSettings,
} from "@/services/content";

/** Flattens tracks + releases into the queue shape the player consumes. */
async function buildQueue(): Promise<PlayerTrack[]> {
  const [tracks, releases] = await Promise.all([getPlayableTracks(), getReleases()]);
  return Promise.all(
    tracks.map(async (track) => {
      const release = releases.find((r) => r.id === track.releaseId);
      const cover = release?.coverId ? await getMedia(release.coverId) : undefined;
      return {
        id: track.id,
        title: track.title,
        artist: track.artist,
        src: track.audioSrc as string,
        duration: track.duration,
        releaseTitle: release?.title ?? "",
        releaseSlug: release?.slug ?? "",
        cover: cover ? { src: cover.src, blurDataURL: cover.blurDataURL } : undefined,
      };
    }),
  );
}

/**
 * Shell for every public page. Everything here (smooth scroll, transition
 * curtain, header, player) stays mounted across navigation — which is what
 * keeps music playing while the visitor moves between pages.
 */
export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [settings, brand, queue] = await Promise.all([
    getSiteSettings(),
    getBrandAssets(),
    buildQueue(),
  ]);

  return (
    <SmoothScroll>
      <PageTransition logo={brand.mark}>
        <PlayerProvider queue={queue}>
          <a
            href="#main"
            className="t-label fixed left-4 top-4 z-[100] -translate-y-24 bg-bone px-5 py-3 text-obsidian focus:translate-y-0"
          >
            Skip to content
          </a>
          <Header
            logo={brand.mark}
            roles={settings.roles}
            phone={settings.phone}
            location={settings.location}
            streaming={settings.streaming}
          />
          <main id="main">{children}</main>
          <Footer settings={settings} logo={brand.full} year={new Date().getFullYear()} />
          <Player />
        </PlayerProvider>
      </PageTransition>
      <div className="grain" aria-hidden="true" />
    </SmoothScroll>
  );
}
