import type { Theme } from "huet";
import { mountIframes, mountVideos } from "huet/images";
import { readableUrl, unrecolored } from "./imageProxies";

/*
  Recolors the page's videos and iframes into a huet preset, alongside
  recolorImages.ts.

  Videos (S3Video.astro) get a canvas laid over them that redraws each frame
  through the preset on the GPU, while the video plays underneath. Their
  pixels are read through the site's proxies (imageProxies.ts), like images.

  Iframes (CodeSandbox embeds, YouTube players) belong to other sites and
  can't be read, so huet approximates the preset with blend layers over them:
  black and white land where the preset puts them, other colors only roughly.

  Both show the original while hovered, which is also when they're used: the
  canvas would otherwise cover a video's controls.
*/

const SELECTOR_OPTIONS = (tag: string) => ({
  selector: `${tag}:not(${unrecolored} ${tag})`,
  hoverOriginal: true,
});

let videos: ReturnType<typeof mountVideos> | null = null;
let iframes: ReturnType<typeof mountIframes> | null = null;

/** Recolor every video and iframe into `theme`, or put the originals back if it's null. */
export function recolorMedia(theme: Theme | null) {
  if (!theme) {
    videos?.destroy();
    iframes?.destroy();
    videos = iframes = null;
    return;
  }
  if (videos) videos.update(theme);
  else videos = mountVideos(document.body, theme, { ...SELECTOR_OPTIONS("video"), readableUrl });
  if (iframes) iframes.update(theme);
  else iframes = mountIframes(document.body, theme, SELECTOR_OPTIONS("iframe"));
}
