import { ASSET } from "./data";

/*
 * High-priority preload of a page's LCP background (AVIF), matching the media query used by
 * .bx-rbg so phones fetch only the 960px file. React hoists these <link>s into <head>.
 */
export function BgPreload({ name }: { name: string }) {
  return (
    <>
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href={`${ASSET}/${name}.avif`}
        media="(min-width: 768px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href={`${ASSET}/${name}-960.avif`}
        media="(max-width: 767px)"
        fetchPriority="high"
      />
    </>
  );
}
