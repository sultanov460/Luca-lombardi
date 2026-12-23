import Image from "next/image";
import Link from "next/link";
import { Rail } from "@/components/Rail";

const styles = [
  { title: "Obsidian Elite Overcoat", href: "/men-collection/m4", src: "/exclusive/elite-overcoat.png", color: "#ffdf9e" },
  { title: "Designer Midi Dress", href: "/women-collection/w6", src: "/exclusive/midi-dress.png", color: "#ffd3c4" },
  { title: "Nubuck Shearling Flight Bomber", href: "/men-collection/m7", src: "/exclusive/flight-bomber.png", color: "#c6dcf7" },
  { title: "Handcrafted Cashmere Coat", href: "/women-collection/w8", src: "/exclusive/cashmere-coat.png", color: "#e3d6f7" },
  { title: "Wool Cashmere Silk Reps Cargo Pant", href: "/men-collection/m8", src: "/exclusive/wool-cashmere.png", color: "#cdeacf" },
  { title: "Couture Evening Gown", href: "/women-collection/w9", src: "/exclusive/evening-gown.png", color: "#ffe9a8" },
  { title: "Silk Cotton Piqué Polo", href: "/men-collection/m9", src: "/exclusive/pique-polo.png", color: "#fbd0dc" },
  { title: "Limited Edition Embellished Jacket", href: "/women-collection/w10", src: "/exclusive/embellished-jacket.png", color: "#c5ebe8" },
];

export const ExclusiveStyles = () => (
  <section className="bg-ink py-20 text-white md:py-28">
    <Rail heading="Exclusive styles">
      {styles.map((item) => (
        <Link key={item.href} href={item.href} className="group block">
          <span
            className="relative isolate block aspect-3/4 overflow-hidden"
            style={{ backgroundColor: item.color }}
          >
            <Image
              src={item.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 24vw, 72vw"
              className="object-cover mix-blend-multiply transition-transform duration-[1.2s] ease-lux group-hover:scale-105"
            />
          </span>
          <span className="mt-4 block text-lg leading-snug">
            <span className="nav-link">{item.title}</span>
          </span>
        </Link>
      ))}
    </Rail>
  </section>
);
