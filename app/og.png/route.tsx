import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/data";

// The link preview picture. It is drawn during the build, so it follows data/site.json.
export const dynamic = "force-static";

const file = (path: string) => readFile(join(process.cwd(), path));
const svg = (data: Buffer | string) => `data:image/svg+xml;base64,${Buffer.from(data).toString("base64")}`;

// the fonts have no emoji, so they are left out of the picture
const plain = (text: string) => text.replace(/[\p{Extended_Pictographic}\uFE0F\u200D]/gu, "").trim();

const meadow = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="240" viewBox="0 0 1200 240">
<path d="M0 100 120 20 240 90 380 0 520 95 680 30 840 100 990 10 1110 80 1200 45V240H0Z" fill="#8fb8c4"/>
<path d="M0 120Q200 55 420 115T850 105T1200 90V240H0Z" fill="#7cc653"/>
<path d="M0 165Q260 105 560 160T1200 140V240H0Z" fill="#54a83f"/>
<path d="M0 205Q300 160 640 200T1200 190V240H0Z" fill="#3c8a34"/>
</svg>`;

export async function GET() {
  const [heading, body, flower] = await Promise.all([
    file("app/fonts/lilita-one-latin-400-normal.ttf"),
    file("app/fonts/fredoka-latin-600-normal.ttf"),
    file("public/icons/icon.svg"),
  ]);
  const tagline = plain(site.tagline);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 30,
          backgroundImage: "linear-gradient(#3f9fe8, #cdeeff)",
          fontFamily: "Fredoka",
        }}
      >
        <img alt="" src={svg(meadow)} width={1200} height={240} style={{ position: "absolute", left: 0, bottom: 0 }} />
        <img alt="" src={svg(flower)} width={230} height={230} />
        <div
          style={{
            display: "flex",
            fontFamily: "Lilita One",
            fontSize: 96,
            color: "#fff",
            textShadow: "0 5px 0 #6b3f1d",
          }}
        >
          {plain(site.title)}
        </div>
        {tagline && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              maxWidth: 1000,
              marginTop: 22,
              padding: "16px 32px",
              borderRadius: 18,
              background: "#fff4dc",
              boxShadow: "0 7px 0 #4a2a12",
              color: "#4a2a12",
              fontSize: 36,
              lineHeight: 1.3,
              textAlign: "center",
            }}
          >
            {tagline}
          </div>
        )}
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Lilita One", data: heading, weight: 400, style: "normal" },
        { name: "Fredoka", data: body, weight: 600, style: "normal" },
      ],
    },
  );
}
