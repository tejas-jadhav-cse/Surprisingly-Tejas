import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/content";
import { Marquee } from "./Marquee";

// Where each photo hangs: how far down the free space (0 top, 1 bottom) and its tilt in degrees
const spots = [
  { drop: 0.1, tilt: -2 },
  { drop: 0.9, tilt: 1.5 },
  { drop: 0.3, tilt: 2 },
  { drop: 1, tilt: -1.5 },
  { drop: 0, tilt: 1 },
  { drop: 0.75, tilt: -2 },
  { drop: 0.15, tilt: 1.5 },
  { drop: 0.95, tilt: 2 },
  { drop: 0.4, tilt: -1.5 },
  { drop: 0.8, tilt: 1 },
];

/**
 * Whole photos floating past, scattered high and low like prints on a wall, edges just overlapping.
 * Each keeps its own shape. Widths follow the square root of that shape, so
 * tall and wide photos cover about the same area (`--print` squared).
 */
export function PhotoStrip() {
  const photos = site.strip.map((photo, i) => {
    const root = Math.sqrt(photo.width / photo.height);
    const { drop, tilt } = spots[i % spots.length];
    return (
      <div key={photo.image} className="-mr-9 h-(--wall) sm:-mr-12">
        <figure
          data-cursor="Smile!"
          className="group relative rotate-(--tilt) overflow-hidden rounded-2xl transition-[rotate,scale] duration-500 ease-soft hover:z-10 hover:scale-[1.08] hover:rotate-0"
          style={{
            "--tilt": `${tilt}deg`,
            background: photo.tint,
            width: `calc(var(--print) * ${root.toFixed(4)})`,
            top: `calc((var(--wall) - var(--print) / ${root.toFixed(4)}) * ${drop})`,
          } as CSSProperties}
        >
          <Image
            src={photo.image}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 640px) 400px, 280px"
            loading="eager"
            fetchPriority="low" // ten photos must not hold up the first screen
            className="block h-auto w-full"
          />
          <figcaption className="absolute inset-x-2 bottom-2 translate-y-3 rounded-xl bg-white/92 px-2.5 py-1.5 text-center text-sm leading-tight opacity-0 transition-[opacity,translate] duration-400 ease-soft group-hover:translate-y-0 group-hover:opacity-100">
            {photo.caption}
          </figcaption>
        </figure>
      </div>
    );
  });

  return (
    <Marquee
      items={photos}
      secondsPerItem={5}
      reverse
      className="photo-strip py-6 [--print:11.5rem] [--wall:19rem] sm:[--print:16.5rem] sm:[--wall:28rem]"
    />
  );
}
