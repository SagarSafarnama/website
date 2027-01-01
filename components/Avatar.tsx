/** Your photo, or a drawn placeholder while "avatar" in site.json is empty. */
export default function Avatar({ src, name }: { src: string; name: string }) {
  if (src) {
    return <img className="avatar" src={src} alt={name} width={160} height={160} />;
  }

  return (
    <svg className="avatar" viewBox="0 0 400 400" role="img" aria-label={name}>
      <rect width="400" height="400" fill="#f6dcae" />
      <circle cx="200" cy="155" r="78" fill="#8a5a33" />
      <path d="M60 400c0-90 62-145 140-145s140 55 140 145Z" fill="#8a5a33" />
    </svg>
  );
}
