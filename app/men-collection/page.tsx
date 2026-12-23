import { Metadata } from "next";
import { getProductsByCollection } from "@/lib/products";
import { Catalog } from "@/widgets/Catalog";
import { CollectionHeader } from "@/widgets/CollectionHeader";

export const metadata: Metadata = {
  title: "Men",
  description: "Overcoats, bombers and knitwear with clean lines, made to be worn together.",
  alternates: { canonical: "/men-collection" },
};

// Refresh stock and prices every five minutes.
export const revalidate = 300;

export default async function Page() {
  return (
    <>
      <CollectionHeader
        title="Men"
        description="Overcoats, bombers and knitwear with clean lines, made to be worn together."
        scene={{
          src: "/men-collection.png",
          focus: [0.5, 0.5],
          color: "#5a2a06",
          weather: { rain: 0.8 },
        }}
      />
      <Catalog catalogData={await getProductsByCollection("men-collection")} />
    </>
  );
}
