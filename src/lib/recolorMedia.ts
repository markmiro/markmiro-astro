import type { Theme } from "huet";
import { mountIframes, mountVideos } from "huet/images";
import { readableUrl } from "./imageProxies";

/*
  Recolors the page's videos and iframes into a huet preset, alongside
  recolorImages.ts. Videos are redrawn frame by frame, read through the site's
  proxies like images. Iframes belong to other sites and can't be read, so
  huet approximates the preset with blend layers over them. Both show the
  original while hovered, so their controls stay usable.
*/

let mounts: { update(theme: Theme): void; destroy(): void }[] | null = null;

/** Recolor every video and iframe into `theme`, or put the originals back if it's null. */
export function recolorMedia(theme: Theme | null) {
  if (!theme) {
    mounts?.forEach((mount) => mount.destroy());
    mounts = null;
  } else if (mounts) {
    mounts.forEach((mount) => mount.update(theme));
  } else {
    mounts = [
      mountVideos(document.body, theme, { selector: "video", hoverOriginal: true, readableUrl }),
      mountIframes(document.body, theme, { selector: "iframe", hoverOriginal: true }),
    ];
  }
}
