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
    color: "#551712",
  },
  {
    title: "The flight bomber",
    text: "Soft nubuck and a shearling collar that does the job of a scarf. It looks better with every winter you wear it.",
    href: "/men-collection/m7",
    src: "/men/flight-bomber.png",
    color: "#a64b0c",
  },
  {
    title: "The embellished jacket",
    text: "Ivory, embroidered by the row, and as bright as the snow behind it. Wear it with something plain.",
    href: "/women-collection/w10",
    src: "/women/embellished-jacket.png",
    color: "#1f5784",
  },
];

/** On wide screens the photo stays in place and changes as you read. */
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
    <section
      className="gutter pt-20 text-white transition-colors duration-1000 max-md:pb-8 md:pt-28"
      style={{ backgroundColor: looks[active].color }}
    >
      <h2 className="display reveal text-5xl md:text-7xl">The winter edit</h2>
      <div className="mt-10 md:mt-0 md:grid md:grid-cols-2 md:gap-[6vw]">
        <div className="sticky top-24 hidden h-[calc(100svh-8rem)] overflow-hidden md:mt-14 md:block">
          {looks.map((look, i) => (
            <Image
              key={look.src}
              src={look.src}
              alt=""
              fill
              sizes="50vw"
              className="object-cover object-[42%_0%] transition-[clip-path,scale] duration-[1.1s] ease-lux"
              style={{
                clipPath: i <= active ? "inset(0)" : "inset(100% 0 0 0)",
                scale: i === active ? "1" : "1.12",
              }}
            />
          ))}
        </div>
        <div>
          {looks.map((look, i) => (
            <article
              key={look.href}
              ref={(el) => {
                items.current[i] = el;
              }}
              className={clsx(
                "mb-14 flex flex-col justify-center transition-opacity duration-700 md:mb-0 md:min-h-[86svh]",
                i !== active && "md:opacity-35",
              )}
            >
              <div className="relative mb-6 aspect-square overflow-hidden md:hidden">
                <Image src={look.src} alt="" fill sizes="100vw" className="object-cover" />
              </div>
              <h3 className="display text-4xl lg:text-6xl">{look.title}</h3>
              <p className="mt-5 max-w-[44ch] text-lg leading-relaxed">
                {look.text}
              </p>
              <Link href={look.href} className="link mt-7 self-start font-semibold">
                View the piece
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
