"use client";

import Fuse from "fuse.js";
import { useAppSelector } from "@/store/hooks";
import { useMemo } from "react";
import { Product } from "@/types/product";
import { ProductCard } from "@/widgets/ProductCard";
import { Container } from "@/components/Container";

interface ProductListProps {
  products: Product[];
}

export const ProductList = ({ products }: ProductListProps) => {
  const query = useAppSelector((state) => state.search.query);

  const fuse = useMemo(() => {
    return new Fuse(products, {
      keys: ["title", "collection"],
      threshold: 0.4,
    });
  }, [products]);

  const filteredProducts = query
    ? fuse.search(query).map((r) => r.item)
    : products;

  return (
    <Container className="py-12 md:py-20">
      <h1 className="display mb-3 text-5xl break-words md:text-7xl">
        {query ? `“${query}”` : "Everything we have"}
      </h1>
      <p className="mb-10 text-lg text-soft" aria-live="polite">
        {filteredProducts.length
          ? `${filteredProducts.length} ${filteredProducts.length === 1 ? "piece" : "pieces"}`
          : "Nothing matches. Try a simpler word, such as coat or dress."}
      </p>
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
        {filteredProducts.map((p) => (
          <ProductCard card={p} key={p.id} />
        ))}
      </div>
    </Container>
  );
};
