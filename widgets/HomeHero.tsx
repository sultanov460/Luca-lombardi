import Image from "next/image";
import Link from "next/link";

const photos = [
  {
    label: "Women",
    href: "/women-collection",
    src: "/women/turtleneck-sweater.png",
    alt: "Woman in a green turtleneck in a velvet armchair by the fire",
    position: "52% 30%",
  },
  {
    label: "Men",
    href: "/men-collection",
    src: "/men/beige-suede.png",
    alt: "Man in a beige suede jacket with a shearling collar in a wooden lodge",
    position: "48% 30%",
  },
];

export const HomeHero = () => (
  <section className="grid bg-olive text-white md:h-[calc(100svh-7.5rem)] md:min-h-[580px] md:grid-cols-[1.05fr_1.35fr]">
    <div className="gutter flex flex-col justify-center py-14 md:py-10">
      <h1 className="display text-[clamp(3.3rem,6.4vw,7.5rem)]">
        {["Timeless", "luxury,", "redefined"].map((word, i) => (
          <span key={word} className="block not-first:mt-[0.1em]">
            <span className="line-mask" style={{ "--i": i } as React.CSSProperties}>
              <span>{word}</span>
            </span>
          </span>
        ))}
      </h1>
      <p className="rise mt-6 max-w-[36ch] text-lg leading-relaxed text-white/90 [--i:4]">
        Suede, wool and cashmere in the colours of a quiet evening by the fire.
      </p>
      <Link href="/new-collection" className="btn btn-light rise mt-8 self-start [--i:5]">
        See what&apos;s new
      </Link>
    </div>
    <div className="duo grid grid-cols-2">
      {photos.map((p, i) => (
        <Link
          key={p.href}
          href={p.href}
          className="unveil relative block overflow-hidden max-md:aspect-3/4"
          style={{ "--i": i + 1 } as React.CSSProperties}
        >
          <Image
            src={p.src}
            alt={p.alt}
            fill
            priority
            sizes="(min-width: 768px) 32vw, 50vw"
            className="object-cover"
            style={{ objectPosition: p.position }}
          />
          <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/80 to-transparent p-5 pt-20 md:p-8 md:pt-28">
            <span className="nav-link display pb-1 text-3xl md:text-4xl">{p.label}</span>
          </span>
        </Link>
      ))}
    </div>
  </section>
);
