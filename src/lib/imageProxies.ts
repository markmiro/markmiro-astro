import { bucketUrl } from "./bucket";

/*
  Image hosts that don't send CORS headers, proxied through the site's origin
  so huet can read their pixels to recolor them. Served by vercel.json's
  rewrites in production and by astro.config.mjs in dev; keep all three in sync.
*/
export const imageProxies: Record<string, string> = {
  "/proxy/s3": bucketUrl,
  "/proxy/vscodethemes": "https://vscodethemes.com",
};

/** A same-origin URL for an image's or video's pixels, if there's a way to read them. */
export function readableUrl(src: string) {
  const url = new URL(src, location.href);
  if (url.origin === location.origin) return url.href;
  const proxy = Object.entries(imageProxies).find(([, origin]) => origin === url.origin);
  return proxy ? proxy[0] + url.pathname + url.search : null;
}

/** Where images keep their original colors: PhotoSwipe's lightbox (Gallery.tsx). */
export const unrecolored = ".pswp";

/** CSS for the images recolorImages can read: same-origin and proxied ones. */
export const readableImages = `:is(${[
  'img[src^="/"]:not([src^="//"])',
  ...Object.values(imageProxies).map((origin) => `img[src^="${origin}/"]`),
].join(", ")}):not(${unrecolored} img)`;
