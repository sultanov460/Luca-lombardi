"use client";

import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const looks = [
  {
    title: "The cashmere coat",
    text: "Double-breasted navy with a clean shoulder. Leave it open over a silk blouse indoors, button it up for the walk home.",
    href: "/women-collection/w8",
    src: "/women/cashmere-coat.png",
    position: "42% 0",
    studio: "/exclusive/cashmere-coat.png",
    pairs: [
      {
        title: "Silk Satin Blouse",
        href: "/women-collection/w3",
        src: "/women/satin-blouse.png",
      },
      {
        title: "Italian Wool Blazer",
        href: "/women-collection/w5",
        src: "/women/wool-blazer.png",
      },
    ],
  },
  {
    title: "The flight bomber",
    text: "Soft nubuck and a shearling collar that does the job of a scarf. It looks better with every winter you wear it.",
    href: "/men-collection/m7",
    src: "/men/flight-bomber.png",
    position: "42% 0",
    studio: "/exclusive/flight-bomber.png",
    pairs: [
      {
        title: "Wool Cashmere Silk Reps Cargo Pant",
        href: "/men-collection/m8",
        src: "/men/cargo-pant.png",
      },
      {
        title: "Silk Cotton Piqué Polo",
        href: "/men-collection/m9",
        src: "/men/pique-polo.png",
      },
    ],
  },
  {
    title: "The midi dress",
    text: "Caramel knit with a wrap front and a leather belt. Soft enough for a long lunch, neat enough for the office.",
    href: "/women-collection/w6",
    src: "/women/midi-dress.png",
    position: "100% 0",
    studio: "/exclusive/midi-dress.png",
    pairs: [
      {
        title: "Genuine Leather Trench Coat",
        href: "/women-collection/w7",
        src: "/women/trench-coat.png",
      },
      {
        title: "Cashmere Turtleneck Sweater",
        href: "/women-collection/w4",
        src: "/women/turtleneck-sweater.png",
      },
    ],
  },
];

/**
 * On wide screens the photo fills the left half and changes while the looks,
 * each with its studio shot and two matching pieces, scroll past on the right.
 */
export const WinterEdit = () => {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting)
            setActive(items.current.indexOf(entry.target as HTMLElement));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-cognac text-white md:grid md:grid-cols-2">
      <div className="sticky top-20 hidden h-[calc(100svh-5rem)] overflow-hidden md:block">
        {looks.map((look, i) => (
          <Image
            key={look.src}
            src={look.src}
            alt=""
            fill
            sizes="50vw"
            className="object-cover object-top transition-opacity duration-[900ms]"
            style={{
              opacity: i <= active ? 1 : 0,
              objectPosition: look.position,
            }}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-linear-to-t from-ink/85 to-transparent p-8 pt-40 lg:p-12 lg:pt-48">
          <h2 className="display text-6xl xl:text-8xl">
            The winter
            <br />
            edit
          </h2>
          <p className="display text-3xl" aria-hidden>
            {active + 1} / {looks.length}
          </p>
        </div>
      </div>
      <h2 className="display gutter pt-12 pb-8 text-5xl md:hidden">
        The winter edit
      </h2>

      <div>
        {looks.map((look, i) => (
          <article
            key={look.href}
            ref={(el) => {
              items.current[i] = el;
            }}
            className={clsx(
              "flex flex-col md:min-h-[calc(100svh-5rem)] md:p-8 lg:p-12",
              i > 0 && "md:border-t md:border-white/25",
            )}
          >
            <div className="relative aspect-square overflow-hidden md:hidden">
              <Image
                src={look.src}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div className="gutter grid gap-x-10 gap-y-4 py-8 md:p-0 md:pb-8 xl:grid-cols-[1.1fr_1fr] xl:items-end">
              <h3 className="display text-5xl lg:text-6xl xl:text-7xl">
                {look.title}
              </h3>
              <p className="max-w-[44ch] leading-relaxed lg:text-lg">
                {look.text}
              </p>
            </div>
            <div className="gutter grid grow grid-cols-[1.7fr_1fr] gap-3 pb-10 md:p-0 lg:gap-4">
              <Link href={look.href} className="group flex min-h-96 flex-col">
                <span className="relative isolate block grow overflow-hidden bg-[#f6ead6]">
                  <Image
                    src={look.studio}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 30vw, 60vw"
                    className="object-cover mix-blend-multiply transition-transform duration-1000 ease-lux group-hover:scale-[1.04]"
                  />
                </span>
                <span className="btn min-h-14">View the piece</span>
              </Link>
              <div className="flex flex-col gap-3 lg:gap-4">
                {look.pairs.map((pair) => (
                  <Link
                    key={pair.href}
                    href={pair.href}
                    className="group flex min-h-44 grow flex-col"
                  >
                    <span className="relative block grow overflow-hidden">
                      <Image
                        src={pair.src}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 18vw, 36vw"
                        className="object-cover object-[50%_35%] transition-transform duration-1000 ease-lux group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-2 text-[15px] leading-snug">
                      <span className="nav-link">{pair.title}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
