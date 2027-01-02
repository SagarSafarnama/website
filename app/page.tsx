import Link from "next/link";
import About from "@/components/About";
import Avatar from "@/components/Avatar";
import EpisodeCard from "@/components/EpisodeCard";
import SocialLinks from "@/components/SocialLinks";
import Year from "@/components/Year";
import { episodes, site } from "@/lib/data";
import { themes, type ThemeName } from "@/lib/themes";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: "Sagar Safarnama",
  url: site.url,
  sameAs: [
    `https://www.youtube.com/@${site.socials.youtube}`,
    `https://open.spotify.com/user/${site.socials.spotify}`,
    `https://www.facebook.com/${site.socials.facebook}`,
    `https://www.instagram.com/${site.socials.instagram}`,
    `https://x.com/${site.socials.x}`,
    `https://www.threads.com/@${site.socials.threads}`,
  ],
};

const themeNames = Object.keys(themes) as ThemeName[];

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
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

      <footer>
        © <Year built={new Date().getFullYear()} /> {site.name}. All rights reserved.
      </footer>
    </main>
  );
}
