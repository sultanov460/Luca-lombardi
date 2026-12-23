"use client";

import Image from "next/image";
import Link from "next/link";
import { PointerEvent, SyntheticEvent, useState } from "react";
import { Rail } from "@/components/Rail";
import { SizeSelector } from "@/components/SizeSelector";
import { WishlistButton } from "@/components/WishlistButton";
import { collectionLabel } from "@/lib/collections";
import { useAppDispatch } from "@/store/hooks";
import { addToCart } from "@/store/slices/cartSlice";
import { setCartOpen } from "@/store/slices/uiSlice";
import { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

/** A pale version of the photo's dominant colour, for the page background. */
function readTint(img: HTMLImageElement): string | null {
  const size = 24;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return null;
  ctx.drawImage(img, 0, 0, size, size);
  const { data } = ctx.getImageData(0, 0, size, size);
  let x = 0;
  let y = 0;
  let total = 0;
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    const max = Math.max(r, g, b);
    const chroma = max - Math.min(r, g, b);
    if (chroma < 12) continue;
    const hue =
      (max === r ? (g - b) / chroma : max === g ? 2 + (b - r) / chroma : 4 + (r - g) / chroma) *
      (Math.PI / 3);
    x += Math.cos(hue) * chroma;
    y += Math.sin(hue) * chroma;
    total += chroma;
  }
  if (!total) return null;
  const strength = Math.min(1, total / (size * size) / 40);
  const hue = Math.round((Math.atan2(y, x) * 180) / Math.PI);
  return `hsl(${hue} ${Math.round(20 + strength * 45)}% ${Math.round(94 - strength * 9)}%)`;
}

interface DetailsProps {
  product: Product;
  related: Product[];
}

export default function Details({ product, related }: DetailsProps) {
  const dispatch = useAppDispatch();
  const available = product.sizes.filter((s) => s.stock > 0);
  const [selectedSizeId, setSelectedSizeId] = useState<number | null>(
    available.length === 1 ? available[0].id : null,
  );
  const [sizeError, setSizeError] = useState(false);
  const [tint, setTint] = useState<string | null>(null);
  const [zoom, setZoom] = useState<string | null>(null);

  const handleAddToCart = () => {
    const size = available.find((s) => s.id === selectedSizeId);
    if (!size) return setSizeError(true);
    dispatch(addToCart({ ...product, sizes: [size], quantity: 1 }));
    dispatch(setCartOpen(true));
  };

  const followPointer = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    setZoom(`${x}% ${y}%`);
  };

  return (
    <div
      className="pb-24 transition-colors duration-1000 md:pb-32"
      style={{ backgroundColor: tint ?? undefined }}
    >
      <div className="lg:grid lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <div
          onPointerMove={followPointer}
          onPointerLeave={() => setZoom(null)}
          className="unveil relative aspect-square overflow-hidden bg-mist lg:aspect-auto lg:h-[calc(100svh-5rem)]"
        >
          <div
            className="absolute inset-0 transition-transform duration-500 ease-lux"
            style={{
              transform: zoom ? "scale(1.9)" : undefined,
              transformOrigin: zoom ?? "center",
            }}
          >
            <Image
              src={product.src}
              alt={product.title}
              fill
              priority
              onLoad={(e: SyntheticEvent<HTMLImageElement>) =>
                setTint(readTint(e.currentTarget))
              }
              sizes="(min-width: 1024px) 100vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <section className="gutter pt-8 lg:sticky lg:top-20 lg:pt-12">
          <nav aria-label="Breadcrumb" className="rise flex gap-2 text-soft">
            <Link href="/" className="nav-link py-2">Home</Link>
            <span className="py-2" aria-hidden>/</span>
            <Link href={`/${product.collection}`} className="nav-link py-2">
              {collectionLabel(product.collection)}
            </Link>
          </nav>
          <h1 className="display rise mt-5 text-5xl xl:text-7xl [--i:1]">
            {product.title}
          </h1>
          <p className="rise mt-5 text-2xl [--i:2]">{product.price}</p>

          <div className="rise max-w-xl [--i:3]">
            <SizeSelector
              sizes={product.sizes}
              selectedSizeId={selectedSizeId}
              onSelect={(id) => {
                setSelectedSizeId(id);
                setSizeError(false);
              }}
            />
            {sizeError && (
              <p role="alert" className="mt-3 text-wine">
                Choose a size first.
              </p>
            )}
            <div className="mt-7 flex gap-2">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!available.length}
                className="btn grow"
              >
                {available.length ? "Add to cart" : "Sold out"}
              </button>
              <WishlistButton product={product} className="size-13! border border-ink/20" />
            </div>

            <dl className="mt-10 border-t border-ink/20">
              {[
                ["Delivery", "Free, 1 to 3 days"],
                ["Returns", "Within 14 days"],
                ["Fit", "For an oversized look, take one size up"],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 border-b border-ink/20 py-3.5">
                  <dt className="text-soft">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>

      {related.length > 0 && (
        <section className="pt-24 md:pt-32">
          <Rail heading="You may also like">
            {related.map((p) => (
              <ProductCard key={p.id} card={p} />
            ))}
          </Rail>
        </section>
      )}
    </div>
  );
}
