import { AmazonIcon, ApplePodcastsIcon, PodcastIcon, SpotifyIcon, YouTubeIcon } from "@/components/icons";

/** The order here is the order of the buttons in the popup. */
export const platforms = {
  youtube: { label: "YouTube", Icon: YouTubeIcon },
  spotify: { label: "Spotify", Icon: SpotifyIcon },
  apple: { label: "Apple Podcasts", Icon: ApplePodcastsIcon },
  amazon: { label: "Amazon Music", Icon: AmazonIcon },
  podcast: { label: "Podcast", Icon: PodcastIcon }, // any other app or site
};

export type Platform = keyof typeof platforms;

export const platformNames = Object.keys(platforms) as Platform[];

export function youtubeId(url: string): string | null {
  const match = url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/live\/|\/embed\/)([\w-]{11})/);
  return match ? match[1] : null;
}
