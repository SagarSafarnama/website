import type { Metadata } from "next";
import Avatar from "@/components/Avatar";
import BackButton from "@/components/BackButton";
import { DownloadIcon } from "@/components/icons";
import { site } from "@/lib/data";

export const metadata: Metadata = { title: "Photo" };

export default function PhotoPage() {
  const extension = site.avatar.split(/[?#]/)[0].match(/\.(\w+)$/)?.[1] ?? "jpg";

  return (
    <main className="photo-page">
      <BackButton />

      {site.avatar ? (
        <>
          <div className="wood photo-frame">
            <img src={site.avatar} alt={site.name} />
          </div>
          <a className="wood button" href={site.avatar} download={`${site.name}.${extension}`}>
            <DownloadIcon />
            <span>Save</span>
          </a>
        </>
      ) : (
        // only reachable by typing /photo while no photo is set
        <Avatar src="" name={site.name} />
      )}
    </main>
  );
}
