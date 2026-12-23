import Link from "next/link";
import { getAllProducts } from "@/lib/products";
import { ProductCard } from "./ProductCard";

export const NewArrivals = async () => {
  const products = (await getAllProducts()).filter((p) => p.isNew).slice(0, 8);
  if (products.length < 4) return null;
  return (
    <section className="gutter py-14 md:py-20">
      <div className="mb-8 flex items-end justify-between gap-6">
        <h2 className="display reveal text-5xl md:text-7xl">Just arrived</h2>
        <Link href="/new-collection" className="link shrink-0 font-semibold">
          See all
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 lg:grid-cols-4">
        {products.slice(0, products.length - (products.length % 4)).map((p) => (
          <div key={p.id} className="reveal min-w-0">
            <ProductCard card={p} />
          </div>
        ))}
      </div>
    </section>
  );
};
