import { themes, type ThemeName } from "@/lib/themes";

/** The one placeholder artwork, recoloured by theme. */
export default function Thumbnail({ theme }: { theme: ThemeName }) {
  const { from, to } = themes[theme];
  const id = `thumb-${theme}`; // same theme = same gradient, so a shared id is fine

  return (
    <svg className="thumbnail" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={from} />
          <stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill={`url(#${id})`} />
      <circle cx="140" cy="125" r="46" fill="#fff" opacity="0.85" />
      <path d="M0 280Q100 200 200 270T400 250V400H0Z" fill="#000" opacity="0.18" />
      <path d="M0 330Q130 260 260 320T400 310V400H0Z" fill="#000" opacity="0.25" />
    </svg>
  );
}
