import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductById, getProductsByCollection } from "@/lib/products";
import { parsePriceToCents } from "@/lib/parsePrice";
import Details from "./Details";

export async function productMetadata(id: string): Promise<Metadata> {
  const product = await getProductById(id);
  if (!product) return { title: "Product not found" };
  return {
    title: product.title,
    description: `${product.title}, ${product.price}. Free shipping and easy returns.`,
    alternates: { canonical: `/${product.collection}/${product.id}` },
    openGraph: { title: product.title, images: [product.src] },
  };
}

export async function ProductPage({ id }: { id: string }) {
  const product = await getProductById(id);
  if (!product) notFound();

  const related = (await getProductsByCollection(product.collection))
    .filter((p) => p.id !== product.id)
    .slice(0, 8);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: `https://www.luca-lombardi.store${product.src}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: (parsePriceToCents(product.price) / 100).toFixed(2),
      availability: `https://schema.org/${product.sizes.some((s) => s.stock > 0) ? "InStock" : "OutOfStock"}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Details key={product.id} product={product} related={related} />
    </>
  );
}
