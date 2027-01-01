import Link from "next/link";
import About from "@/components/About";
import Avatar from "@/components/Avatar";
import EpisodeCard from "@/components/EpisodeCard";
import SocialLinks from "@/components/SocialLinks";
import { episodes, site } from "@/lib/data";
import { themes, type ThemeName } from "@/lib/themes";

const themeNames = Object.keys(themes) as ThemeName[];

export default function Home() {
  return (
    <main>
      <header>
        {site.avatar ? (
          <Link className="avatar-link" href="/photo" aria-label="View my photo">
            <Avatar src={site.avatar} name={site.name} />
          </Link>
        ) : (
          <Avatar src="" name={site.name} />
        )}
        <h1>{site.name}</h1>
        {site.tagline && <p className="paper tagline">{site.tagline}</p>}
        <SocialLinks />
      </header>

      <section className="gallery" aria-label="Episodes">
        {episodes.map((episode, i) => (
          <EpisodeCard key={i} episode={episode} theme={themeNames[i % themeNames.length]} />
        ))}
      </section>

      <About />

      <footer>© {new Date().getFullYear()} {site.name}. All rights reserved.</footer>
    </main>
  );
}
