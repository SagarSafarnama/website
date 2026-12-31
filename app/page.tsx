import EpisodeCard from "@/components/EpisodeCard";
import Landscape from "@/components/Landscape";
import SocialLinks from "@/components/SocialLinks";
import { episodes, site } from "@/lib/data";
import { themes, type ThemeName } from "@/lib/themes";

const themeNames = Object.keys(themes) as ThemeName[];

export default function Home() {
  return (
    <>
      <Landscape />
      <main>
        <header>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="avatar" src={site.avatar || "/default-avatar.svg"} alt={site.name} width={160} height={160} />
          <h1>{site.name}</h1>
          <SocialLinks />
        </header>

        <section className="gallery" aria-label="Episodes">
          {episodes.map((episode, i) => (
            <EpisodeCard key={i} episode={episode} theme={themeNames[i % themeNames.length]} />
          ))}
        </section>
      </main>
    </>
  );
}
