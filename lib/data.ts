import { existsSync } from "node:fs";
import { join } from "node:path";
import siteJson from "@/data/site.json";
import episodesJson from "@/data/episodes.json";
import { platformNames, type Platform } from "@/lib/platforms";
import { themes, type ThemeName } from "@/lib/themes";

export interface Episode {
  title: string;
  /** One link per platform the episode is on */
  links: Partial<Record<Platform, string>>;
  /** Optional: a file in public/ such as "/thumbnails/episode-1.jpg", or a full https:// link */
  image?: string;
  /** Placeholder colour from lib/themes.ts, used when there is no image */
  color?: ThemeName;
}

// A mistyped file name would otherwise only show up as a broken picture on the live site.
function checkImage(path: string | undefined, where: string) {
  if (path?.startsWith("/") && !existsSync(join(process.cwd(), "public", path))) {
    throw new Error(`${where}: there is no file "public${path}" (capital letters matter)`);
  }
}

export const site = siteJson;
checkImage(site.avatar, 'data/site.json, "avatar"');

// Fails the build with a clear message if episodes.json has a mistake.
export const episodes: Episode[] = (episodesJson as unknown as Partial<Episode>[]).map((e, i) => {
  const where = `data/episodes.json, item ${i + 1}`;
  if (!e.title) throw new Error(`${where}: "title" is required`);

  const links = Object.entries(e.links ?? {});
  if (!links.some(([, url]) => url)) throw new Error(`${where}: add at least one link in "links"`);
  const unknown = links.find(([name]) => !platformNames.includes(name as Platform));
  if (unknown) {
    throw new Error(`${where}: unknown platform "${unknown[0]}". Use ${platformNames.join(", ")}`);
  }
  if (e.color && !(e.color in themes)) {
    throw new Error(`${where}: "color" must be one of ${Object.keys(themes).join(", ")}`);
  }
  checkImage(e.image, where);
  return e as Episode;
});
