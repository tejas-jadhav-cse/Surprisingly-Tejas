import Image from "next/image";
import { site } from "@/content";
import { Marquee } from "./Marquee";

/**
 * A drifting wall of photos, each one whole and in its own shape.
 * Photos in a column share one width, chosen so that their heights plus the
 * gaps add up to exactly the height of the wall. That keeps the top and bottom
 * edges straight while the seams inside land at different heights.
 */
export function PhotoStrip() {
  const columns = site.strip.map((column) => {
    const heightPerWidth = column.reduce((sum, photo) => sum + photo.height / photo.width, 0);
    return (
      <div
        key={column[0].image}
        className="flex flex-col gap-4"
        style={{ width: `calc((var(--wall) - ${column.length - 1}rem) / ${heightPerWidth.toFixed(5)})` }}
      >
        {column.map((photo) => (
          <figure
            key={photo.image}
            data-cursor="Smile!"
            className="group relative overflow-hidden rounded-[1.375rem] transition-transform duration-500 ease-soft hover:z-10 hover:scale-[1.03] hover:-rotate-1"
            style={{ background: photo.tint }}
          >
            <Image
              src={photo.image}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 640px) 450px, 340px"
              loading="eager"
              className="block h-auto w-full"
            />
            <figcaption className="absolute inset-x-2.5 bottom-2.5 translate-y-3 rounded-2xl bg-white/92 px-3 py-2 text-center text-[0.95rem] leading-tight opacity-0 transition-[opacity,translate] duration-400 ease-soft group-hover:translate-y-0 group-hover:opacity-100">
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  });

  return <Marquee items={columns} secondsPerItem={8} minItems={10} reverse className="photo-strip py-5 [--wall:26rem] sm:[--wall:35rem]" />;
}
