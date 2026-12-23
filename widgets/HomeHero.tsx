import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const panels = [
  { title: "Women", href: "/women-collection", src: "/women/evening-gown.png", position: "50% 25%" },
  { title: "Men", href: "/men-collection", src: "/men/premium-black.png", position: "58% 20%" },
  { title: "Sunglasses", href: "/sunglasses-collection", src: "/sunglasses/sunglasses-urban.png", position: "50% 20%" },
  { title: "New in", href: "/new-collection", src: "/women/trench-coat.png", position: "50% 20%" },
];

export const HomeHero = () => (
  <section className="gutter pt-8 pb-4 md:pt-10">
    <h1 className="display mb-8 text-[clamp(3.1rem,7.7vw,9.5rem)] md:whitespace-nowrap md:mb-10">
      {["Timeless", "luxury,", "redefined"].map((word, i) => (
        <span key={word}>
          <span className="line-mask" style={{ "--i": i } as React.CSSProperties}>
            <span>{word}</span>
          </span>{" "}
        </span>
      ))}
    </h1>
    <nav aria-label="Collections" className="panels">
      {panels.map((p, i) => (
        <Link
          key={p.href}
          href={p.href}
          className="panel unveil"
          style={{ "--i": i + 2 } as React.CSSProperties}
        >
          <Image
            src={p.src}
            alt=""
            fill
            priority={i < 2}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="object-cover"
            style={{ objectPosition: p.position }}
          />
          <span className="panel-text">
            <span className="display block text-4xl whitespace-nowrap md:text-[clamp(1.4rem,2.7vw,3rem)]">
              {p.title}
            </span>
            <span className="panel-more mt-2 flex items-center gap-2">
              View the collection <FiArrowRight />
            </span>
          </span>
        </Link>
      ))}
    </nav>
  </section>
);
