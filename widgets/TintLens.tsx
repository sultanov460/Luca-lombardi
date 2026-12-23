"use client";

import Image from "next/image";
import Link from "next/link";
import { PointerEvent, useRef, useState } from "react";

const tints = [
  { name: "Amber", color: "#ff9d2e", ground: "#c2540a" },
  { name: "Rose", color: "#ff6f91", ground: "#b3264e" },
  { name: "Forest", color: "#5fb86a", ground: "#1c6338" },
  { name: "Ocean", color: "#4aa3f0", ground: "#0f4f94" },
];
const SRC = "/sunglasses/sunglasses-collection.png";

/** A lens follows the pointer and shows the scene through the chosen tint. */
export const TintLens = () => {
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const tint = tints[active];

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = box.current!;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--y", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <section
      className="relative py-16 text-white transition-colors duration-1000 md:py-24"
      style={{ backgroundColor: tint.ground }}
    >
      <div className="gutter mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="display reveal text-5xl md:text-8xl">Change the light</h2>
          <p className="mt-4 max-w-[46ch] text-lg">
            Pick a tint and move the lens over the scene.
          </p>
        </div>
        <div role="group" aria-label="Lens tint" className="flex flex-wrap gap-2">
          {tints.map((t, i) => (
            <button
              key={t.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`flex h-12 items-center gap-3 border px-4 font-medium transition-colors duration-300 ${i === active ? "border-white bg-white text-ink" : "border-white/50 hover:border-white"}`}
            >
              <span className="size-5 rounded-full" style={{ backgroundColor: t.color }} />
              {t.name}
            </button>
          ))}
        </div>
      </div>
      <div className="gutter">
        <div
          ref={box}
          onPointerMove={move}
          onPointerDown={move}
          className="lens-box relative aspect-4/5 touch-pan-y overflow-hidden sm:aspect-video xl:aspect-[2/1]"
        >
          <Image
            src={SRC}
            alt="Sunglasses on a stone ledge by a pool"
            fill
            sizes="100vw"
            className="object-cover brightness-110 saturate-[0.55]"
          />
          <div className="lens absolute inset-0" aria-hidden>
            <Image src={SRC} alt="" fill sizes="100vw" className="scale-[1.12] object-cover contrast-115 saturate-150" />
            <div
              className="absolute inset-0 mix-blend-multiply transition-colors duration-700"
              style={{ backgroundColor: tint.color }}
            />
          </div>
          <div className="lens-rim" aria-hidden />
        </div>
        <Link href="/sunglasses-collection" className="btn btn-light mt-8">
          Shop sunglasses
        </Link>
      </div>
    </section>
  );
};
