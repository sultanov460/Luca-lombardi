import Image from "next/image";
import Link from "next/link";
import { Rail } from "@/components/Rail";

const styles = [
  { title: "Obsidian Elite Overcoat", href: "/men-collection/m4", src: "/exclusive/elite-overcoat.png" },
  { title: "Designer Midi Dress", href: "/women-collection/w6", src: "/exclusive/midi-dress.png" },
  { title: "Nubuck Shearling Flight Bomber", href: "/men-collection/m7", src: "/exclusive/flight-bomber.png" },
  { title: "Handcrafted Cashmere Coat", href: "/women-collection/w8", src: "/exclusive/cashmere-coat.png" },
  { title: "Wool Cashmere Silk Reps Cargo Pant", href: "/men-collection/m8", src: "/exclusive/wool-cashmere.png" },
  { title: "Couture Evening Gown", href: "/women-collection/w9", src: "/exclusive/evening-gown.png" },
  { title: "Silk Cotton Piqué Polo", href: "/men-collection/m9", src: "/exclusive/pique-polo.png" },
  { title: "Limited Edition Embellished Jacket", href: "/women-collection/w10", src: "/exclusive/embellished-jacket.png" },
];

export const ExclusiveStyles = () => (
  <section className="bg-mist py-20 md:py-28">
    <Rail heading="Exclusive styles">
      {styles.map((item) => (
        <Link key={item.href} href={item.href} className="group block">
          <span className="relative isolate block aspect-3/4 overflow-hidden bg-[#f6ead6]">
            <Image
              src={item.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 24vw, 72vw"
              className="object-cover mix-blend-multiply transition-transform duration-1000 ease-lux group-hover:scale-105"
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
