/** The drawn placeholder. It always sits behind your photo. */
export function AvatarArt() {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="400" height="400" fill="#f6dcae" />
      <circle cx="200" cy="155" r="78" fill="#8a5a33" />
      <path d="M60 400c0-90 62-145 140-145s140 55 140 145Z" fill="#8a5a33" />
    </svg>
  );
}

export default function Avatar({ src, name }: { src: string; name: string }) {
  return (
    <span className="avatar" role="img" aria-label={name}>
      <AvatarArt />
      {/* a background image draws nothing if the file is missing */}
      {src && <span className="cover" style={{ backgroundImage: `url("${src}")` }} />}
    </span>
  );
}