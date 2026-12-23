"use client";

import Image from "next/image";
import Link from "next/link";
import { WishlistButton } from "@/components/WishlistButton";
import { Product } from "@/types/product";

export const ProductCard = ({ card }: { card: Product }) => {
  const soldOut = card.sizes?.length > 0 && card.sizes.every((s) => s.stock <= 0);
  return (
    <article className="group relative">
      <Link href={`/${card.collection}/${card.id}`} className="block">
        <div className="relative aspect-4/5 overflow-hidden bg-mist">
          {card.src && (
            <Image
              src={card.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 24vw, (min-width: 768px) 33vw, 50vw"
              className="object-cover object-top transition-transform duration-[1.2s] ease-lux group-hover:scale-105"
            />
          )}
          {(soldOut || card.isNew) && (
            <span className={`absolute top-0 left-0 px-3 py-1.5 text-sm font-semibold ${soldOut ? "bg-white" : "bg-wine text-white"}`}>
              {soldOut ? "Sold out" : "New"}
            </span>
          )}
        </div>
        <div className="mt-3 pr-11">
          <h3 className="leading-snug font-medium">{card.title}</h3>
          <p className="mt-1 text-soft">{card.price}</p>
        </div>
      </Link>
      <WishlistButton product={card} className="absolute! right-0 bottom-1" />
    </article>
  );
};
