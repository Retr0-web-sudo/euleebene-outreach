/* ------------------------------------------------------------------
   Scenery-only artwork: dawn savanna, path, Lomé coast, grove and
   still water. No human figures anywhere. Every scene is an original
   vector illustration drawn for Euleebene Global Outreach; the SVG
   masters live in website/art-source/scenery and are rasterised to
   responsive WebP files in public/scenery (800w and 1600w).

   WebP decodes in milliseconds, unlike a complex SVG that has to be
   rasterised on every first visit, so the hero paints almost at once
   and never blocks the main thread on slow phones.

   Above-the-fold scenery is eager and high priority; below-the-fold
   scenery is lazy. `-nostars` files are the calmer daytime variants
   used behind text-heavy bands.
   ------------------------------------------------------------------ */

export type SceneVariant = "dawn" | "path" | "coast" | "grove" | "water";

export function Scenery({
  variant = "dawn",
  className = "",
  stars = true,
  lazy = false,
}: {
  variant?: SceneVariant;
  className?: string;
  stars?: boolean;
  /** Below-the-fold scenery (verse bands, teasers) loads as the visitor approaches it. */
  lazy?: boolean;
}) {
  const file = stars ? variant : `${variant}-nostars`;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- decorative art with fixed 16:9 masters; the pre-built WebP sizes are already optimal
    <img
      className={`scenery ${className}`.trim()}
      src={`/scenery/${file}-1600.webp`}
      srcSet={`/scenery/${file}-800.webp 800w, /scenery/${file}-1600.webp 1600w`}
      sizes="100vw"
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      loading={lazy ? "lazy" : "eager"}
      fetchPriority={lazy ? "low" : "high"}
      width={1600}
      height={900}
    />
  );
}
