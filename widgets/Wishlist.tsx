"use client";

import Link from "next/link";
import { Container } from "@/components/Container";
import { useAppSelector } from "@/store/hooks";
import { ProductCard } from "./ProductCard";

export const Wishlist = () => {
  const items = useAppSelector((s) => s.wishlist.items);
  return (
    <Container className="py-12 md:py-20">
      <h1 className="display mb-10 text-5xl md:text-7xl">Wishlist</h1>
      {items.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {items.map((p) => (
            <div key={p.id} className="rise min-w-0">
              <ProductCard card={p} />
            </div>
          ))}
        </div>
      ) : (
        <>
          <p className="max-w-[44ch] text-lg text-soft">
            Press the heart on any piece to keep it here.
          </p>
          <Link href="/new-collection" className="btn mt-8">
            See what&apos;s new
          </Link>
        </>
      )}
    </Container>
  );
};
