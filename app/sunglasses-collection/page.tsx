import { Metadata } from "next";
import { getProductsByCollection } from "@/lib/products";
import { Catalog } from "@/widgets/Catalog";
import { CollectionHeader } from "@/widgets/CollectionHeader";

export const metadata: Metadata = {
  title: "Sunglasses",
  description: "Acetate and metal frames that finish the look in any season.",
  alternates: { canonical: "/sunglasses-collection" },
};

// Refresh stock and prices every five minutes.
export const revalidate = 300;

export default async function Page() {
  return (
    <>
      <CollectionHeader
        title="Sunglasses"
        description="Acetate and metal frames that finish the look in any season."
        scene={{
          src: "/sunglasses/sunglasses-collection.png",
          focus: [0.5, 0.5],
          color: "#a8374b",
          weather: { dust: 0.8 },
        }}
      />
      <Catalog catalogData={await getProductsByCollection("sunglasses-collection")} />
    </>
  );
}
