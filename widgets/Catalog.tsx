"use client";

import clsx from "clsx";
import { useMemo, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { Container } from "@/components/Container";
import { parsePriceToCents } from "@/lib/parsePrice";
import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

const STEP = 8;
const SORTS = {
  featured: "Featured",
  new: "New first",
  low: "Price: low to high",
  high: "Price: high to low",
};
type Sort = keyof typeof SORTS;

const price = (p: Product) => parsePriceToCents(p.price);

export const Catalog = ({ catalogData }: { catalogData: Product[] }) => {
  const [visible, setVisible] = useState(STEP);
  const [sort, setSort] = useState<Sort>("featured");
  const [size, setSize] = useState<string | null>(null);

  const sizes = useMemo(
    () => [...new Set(catalogData.flatMap((p) => p.sizes?.map((s) => s.label) ?? []))],
    [catalogData],
  );

  const products = useMemo(() => {
    const list = catalogData.filter(
      (p) => !size || p.sizes?.some((s) => s.label === size && s.stock > 0),
    );
    if (sort === "new") list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "low") list.sort((a, b) => price(a) - price(b));
    if (sort === "high") list.sort((a, b) => price(b) - price(a));
    return list;
  }, [catalogData, size, sort]);

  const pickSize = (label: string | null) => {
    setSize(label);
    setVisible(STEP);
  };

  return (
    <Container className="pt-8 pb-24 md:pb-32">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-line pb-6">
        {sizes.length > 1 && (
          <div role="group" aria-label="Size in stock" className="flex flex-wrap gap-1">
            {[null, ...sizes].map((label) => (
              <button
                key={label ?? "all"}
                type="button"
                aria-pressed={size === label}
                onClick={() => pickSize(label)}
                className={clsx(
                  "h-11 min-w-11 px-3.5 font-medium transition-colors duration-300",
                  size === label ? "bg-ink text-white" : "hover:bg-mist",
                )}
              >
                {label ?? "All sizes"}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-6">
          <p className="text-soft" aria-live="polite">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
          <label className="relative flex items-center">
            <span className="sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-11 appearance-none border border-line bg-white pr-10 pl-4 font-medium transition-colors hover:border-ink"
            >
              {Object.entries(SORTS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
            <FiChevronDown className="pointer-events-none absolute right-3.5" />
          </label>
        </div>
      </div>

      {products.length ? (
        <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-5 lg:grid-cols-4">
          {products.slice(0, visible).map((card, i) => (
            <div
              key={`${card.id}-${sort}-${size}`}
              className="rise min-w-0"
              style={{ "--i": i % STEP } as React.CSSProperties}
            >
              <ProductCard card={card} />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="mb-6 text-lg text-soft">
            {size ? `Nothing in size ${size} right now.` : "This collection is empty right now."}
          </p>
          {size && (
            <button type="button" onClick={() => pickSize(null)} className="btn">
              Show all sizes
            </button>
          )}
        </div>
      )}

      {visible < products.length && (
        <button
          type="button"
          onClick={() => setVisible(visible + STEP)}
          className="btn mx-auto mt-16 flex!"
        >
          Show more
        </button>
      )}
    </Container>
  );
};
