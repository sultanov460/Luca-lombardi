"use client";

import Image from "next/image";
import Link from "next/link";
import { PointerEvent, useRef } from "react";

const photos = [
  {
    label: "Women",
    href: "/women-collection",
    src: "/women/turtleneck-sweater.png",
    alt: "Woman in a green turtleneck in a velvet armchair by the fire",
    position: "52% 30%",
    fire: "92% 64%",
  },
  {
    label: "Men",
    href: "/men-collection",
    src: "/men/beige-suede.png",
    alt: "Man in a beige suede jacket with a shearling collar in a wooden lodge",
    position: "48% 30%",
    fire: "100% 60%",
  },
];

export const HomeHero = () => {
  const ref = useRef<HTMLElement>(null);

  // The light and the photos lean towards the pointer; CSS smooths the way.
  const follow = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty(
      "--mx",
      String((e.clientX - box.left) / box.width),
    );
    ref.current.style.setProperty(
      "--my",
      String((e.clientY - box.top) / box.height),
    );
  };

  return (
    <section
      ref={ref}
      onPointerMove={follow}
      className="hero relative grid overflow-hidden bg-olive text-white md:h-[calc(100svh-7.5rem)] md:min-h-[580px] md:grid-cols-[1.05fr_1.35fr]"
    >
      <div className="hero-light absolute inset-0" aria-hidden />
      <div className="gutter pointer-events-none relative z-10 flex min-w-0 flex-col justify-center py-14 md:py-8">
        <h1 className="display text-[clamp(4.2rem,19vw,7rem)] md:text-[min(10.4vw,16.5svh)] md:whitespace-nowrap">
          {["Timeless", "luxury,", "redefined"].map((word, i) => (
            <span key={word} className="block not-first:mt-[0.1em]">
              <span
                className="line-mask"
                style={{ "--i": i * 1.6 + 4 } as React.CSSProperties}
              >
                <span>{word}</span>
              </span>
            </span>
          ))}
        </h1>
        <p className="rise mt-6 max-w-[36ch] text-lg leading-relaxed text-white/90 [--i:11]">
          Suede, wool and cashmere in the colours of a quiet evening by the
          fire.
        </p>
        <Link
          href="/new-collection"
          className="btn btn-light rise pointer-events-auto mt-7 self-start [--i:13]"
        >
          See what&apos;s new
        </Link>
      </div>
      <div className="duo grid grid-cols-2">
        {photos.map((p, i) => (
          <Link
            key={p.href}
            href={p.href}
            className="hero-photo relative block overflow-hidden max-md:aspect-3/4"
            style={{ "--i": i, "--depth": i ? 1.6 : 1 } as React.CSSProperties}
          >
            <span className="hero-frame">
              <Image
                src={p.src}
                alt={p.alt}
                fill
                priority
                sizes="(min-width: 768px) 32vw, 50vw"
                className="object-cover"
                style={{ objectPosition: p.position }}
              />
            </span>
            <span
              aria-hidden
              className="firelight"
              style={{ "--fire": p.fire } as React.CSSProperties}
            />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent p-5 pt-20 md:p-8 md:pt-28">
              <span className="nav-link display pb-1 text-3xl md:text-4xl">
                {p.label}
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
};
