/**
 * Sets the sky from the visitor's local time.
 * Must stay self-contained: it is also inlined into the HTML so the
 * right sky shows before React loads (no daytime flash at night).
 * Preview any time of day with ?hour=22 in the address.
 */
export function applySky() {
  const now = new Date();
  const forced = parseFloat(new URLSearchParams(window.location.search).get("hour") ?? "");
  const hour = forced >= 0 && forced < 24 ? forced : now.getHours() + now.getMinutes() / 60;

  const phase =
    hour >= 7 && hour < 17 ? "day" : hour >= 17 && hour < 19 ? "dusk" : hour >= 5 && hour < 7 ? "dawn" : "night";

  // Sun travels 6:00-18:00, moon 18:00-6:00. t goes 0 to 1 across the sky.
  const isSun = hour >= 6 && hour < 18;
  const t = ((hour - 6 + 24) % 12) / 12;
  // Kept to the sides so it never hides behind the profile photo.
  const x = t < 0.5 ? 6 + t * 40 : 74 + (t - 0.5) * 40;
  const y = 26 - Math.sin(t * Math.PI) * 20;

  const root = document.documentElement;
  root.dataset.phase = phase;
  root.dataset.orb = isSun ? "sun" : "moon";
  root.style.setProperty("--orb-x", x + "%");
  root.style.setProperty("--orb-y", y + "vh");
}
