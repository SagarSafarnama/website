import { site } from "@/lib/data";

/** A classroom greenboard. The words live in data/site.json. */
export default function About() {
  return (
    <section className="board" aria-labelledby="about-title">
      <h2 id="about-title">{site.about.title}</h2>
      {site.about.paragraphs.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </section>
  );
}
