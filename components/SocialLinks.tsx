import {
  EmailIcon, FacebookIcon, InstagramIcon, SpotifyIcon, ThreadsIcon, XIcon, YouTubeIcon, type Icon,
} from "@/components/icons";
import { site } from "@/lib/data";

type Key = keyof typeof site.socials;

const networks: { key: Key; label: string; Icon: Icon; url: (u: string) => string }[] = [
  { key: "youtube", label: "YouTube", Icon: YouTubeIcon, url: (u) => `https://www.youtube.com/@${u}` },
  { key: "spotify", label: "Spotify", Icon: SpotifyIcon, url: (u) => `https://open.spotify.com/user/${u}` },
  { key: "facebook", label: "Facebook", Icon: FacebookIcon, url: (u) => `https://www.facebook.com/${u}` },
  { key: "instagram", label: "Instagram", Icon: InstagramIcon, url: (u) => `https://www.instagram.com/${u}` },
  { key: "x", label: "X (Twitter)", Icon: XIcon, url: (u) => `https://x.com/${u}` },
  { key: "threads", label: "Threads", Icon: ThreadsIcon, url: (u) => `https://www.threads.com/@${u}` },
];

export default function SocialLinks() {
  return (
    <nav className="socials" aria-label="Social links">
      <div className="social-icons">
        {networks.map(({ key, label, Icon, url }) => {
          const value = site.socials[key].trim().replace(/^@/, "");
          if (!value) return null; // leave empty in site.json to hide
          const href = value.startsWith("https://") ? value : url(value);
          return (
            <a key={key} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
              <Icon />
            </a>
          );
        })}
      </div>
      {site.email && (
        <a className="wood button" href={`mailto:${site.email}`}>
          <EmailIcon />
          <span>Send Me an Email</span>
        </a>
      )}
    </nav>
  );
}
