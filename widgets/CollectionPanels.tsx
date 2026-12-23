import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

const panels = [
  { title: "Women", href: "/women-collection", src: "/women/satin-blouse.png", position: "50% 20%", color: "#7d1128" },
  { title: "Men", href: "/men-collection", src: "/men/premium-black.png", position: "58% 20%", color: "#8a4a08" },
  { title: "Sunglasses", href: "/sunglasses-collection", src: "/sunglasses/sunglasses-harper.png", position: "50% 20%", color: "#b04a55" },
  { title: "New in", href: "/new-collection", src: "/women/trench-coat.png", position: "50% 20%", color: "#14306b" },
];

export const CollectionPanels = () => (
  <section className="gutter py-16 md:py-24">
    <h2 className="display reveal mb-8 text-[clamp(3.1rem,7.7vw,9.5rem)] md:mb-10 md:whitespace-nowrap">
      Timeless luxury, redefined
    </h2>
    <nav aria-label="Collections" className="panels">
      {panels.map((p) => (
        <Link
          key={p.href}
          href={p.href}
          className="panel"
          style={{ "--panel": p.color } as React.CSSProperties}
        >
          <Image
            src={p.src}
            alt=""
            fill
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
