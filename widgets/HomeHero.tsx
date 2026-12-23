"use client";

import Link from "next/link";
import { useState } from "react";
import { FiArrowRight, FiPause, FiPlay } from "react-icons/fi";
import { SceneCanvas } from "@/components/SceneCanvas";
import type { Scene } from "@/lib/scenes";

interface HeroScene extends Scene {
  title: string;
  text: string;
  action: string;
  href: string;
}

const scenes: HeroScene[] = [
  {
    title: "Fire and snow",
    text: "Midnight silk for the kind of evening that ends by the fireplace.",
    action: "See the gown",
    href: "/women-collection/w9",
    src: "/women/evening-gown.png",
    focus: [0.5, 0.2],
    color: "#12235c",
    weather: { snow: 0.55, embers: 0.9 },
  },
  {
    title: "City after dark",
    text: "Puffers and bombers for wet streets, neon and the last train home.",
    action: "Shop men",
    href: "/men-collection",
    src: "/men/urban.png",
    focus: [0.5, 0.22],
    color: "#00414d",
    weather: { rain: 1 },
  },
  {
    title: "Golden hour",
    text: "A silk cotton polo, a warm terrace and nowhere to be until dinner.",
    action: "See the polo",
    href: "/men-collection/m9",
    src: "/men/pique-polo.png",
    focus: [0.5, 0.35],
    color: "#a13d1a",
    weather: { dust: 1 },
  },
  {
    title: "The emerald room",
    text: "Knitwear in the colour of old velvet, warm from the first touch.",
    action: "Shop women",
    href: "/women-collection",
    src: "/women/turtleneck-sweater.png",
    focus: [0.5, 0.25],
    color: "#07513a",
    weather: { embers: 1 },
  },
];

export const HomeHero = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const scene = scenes[active];

  return (
    <section
      aria-label="Scenes from the collection"
      className={`relative flex h-[calc(100svh-7.5rem)] min-h-[600px] flex-col justify-end overflow-hidden text-white md:sticky md:top-20 ${paused ? "is-paused" : ""}`}
    >
      <h1 className="sr-only">Luca Lombardi: timeless luxury, redefined</h1>
      <SceneCanvas scenes={scenes} index={active} paused={paused} />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/45 to-transparent" />

      <div className="gutter relative flex grow flex-col justify-end pb-6 md:pb-10">
        <div key={active} className="md:my-auto md:max-w-[52%]">
          <p className="display text-[clamp(3.6rem,10.5vw,11rem)] leading-[0.92]!">
            {scene.title.split(" ").map((word, i) => (
              <span key={i}>
                <span className="line-mask" style={{ "--i": i * 1.4 + 3 } as React.CSSProperties}>
                  <span>{word}</span>
                </span>{" "}
              </span>
            ))}
          </p>
          <p className="rise mt-5 max-w-[34ch] text-lg leading-relaxed md:text-xl [--i:9]">
            {scene.text}
          </p>
          <Link href={scene.href} className="btn btn-light rise mt-7 [--i:11]">
            {scene.action} <FiArrowRight />
          </Link>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? "Play scenes" : "Pause scenes"}
            className="grid size-11 shrink-0 place-items-center border border-white/50 transition-colors hover:bg-white hover:text-ink"
          >
            {paused ? <FiPlay /> : <FiPause />}
          </button>
          <ol className="flex grow gap-2 md:gap-5">
            {scenes.map((s, i) => (
              <li key={s.title} className="flex-1">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={i === active}
                  aria-label={s.title}
                  className={`block min-h-11 w-full pt-2 text-left transition-opacity duration-300 ${i === active ? "" : "opacity-65 hover:opacity-100"}`}
                >
                  <span className="block h-0.5 bg-white/35">
                    {i === active && (
                      <span
                        className="scene-progress block h-full bg-white"
                        onAnimationEnd={() => setActive((active + 1) % scenes.length)}
                      />
                    )}
                  </span>
                  <span className="mt-2 hidden truncate md:block">{s.title}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
