"use client";

import { useId, useRef } from "react";
import { CloseIcon, PlayIcon } from "@/components/icons";
import Thumbnail from "@/components/Thumbnail";
import type { Episode } from "@/lib/data";
import { platformNames, platforms, youtubeId } from "@/lib/platforms";
import type { ThemeName } from "@/lib/themes";

export default function EpisodeCard({ episode, theme }: { episode: Episode; theme: ThemeName }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const available = platformNames.filter((name) => episode.links[name]);
  const videoId = youtubeId(episode.links.youtube ?? "");
  const fromYoutube = !episode.image && videoId;
  const image = episode.image || (videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : null);
  const close = () => dialog.current?.close();

  const content = (
    <>
      <span className="picture">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" loading="lazy" className={fromYoutube ? "yt-thumb" : undefined} />
        ) : (
          <Thumbnail theme={episode.color ?? theme} />
        )}
        <span className="play" aria-hidden>
          <PlayIcon />
        </span>
        <span className="badges">
          {available.map((name) => {
            const { Icon, label } = platforms[name];
            return (
              <span key={name} className={`badge ${name}`} title={label}>
                <Icon />
              </span>
            );
          })}
        </span>
      </span>
      <span className="caption">{episode.title}</span>
    </>
  );

  // Only one platform: skip the popup and go straight there.
  if (available.length === 1) {
    const name = available[0];
    return (
      <a className="wood frame" href={episode.links[name]} target="_blank" rel="noopener noreferrer">
        {content}
        <span className="sr-only">Open on {platforms[name].label}</span>
      </a>
    );
  }

  return (
    <>
      <button type="button" className="wood frame" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        {content}
        <span className="sr-only">Choose where to listen</span>
      </button>

      <dialog
        ref={dialog}
        className="popup"
        aria-labelledby={titleId}
        // a click on the dimmed backdrop targets the dialog element itself
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="wood sign">
          <button type="button" className="close" onClick={close} aria-label="Close">
            <CloseIcon />
          </button>
          <p className="sign-hint">Listen or watch on</p>
          <h2 id={titleId}>{episode.title}</h2>
          {available.map((name) => {
            const { Icon, label } = platforms[name];
            return (
              <a
                key={name}
                className="option"
                href={episode.links[name]}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                <span className={`badge ${name}`}>
                  <Icon />
                </span>
                {label}
              </a>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
