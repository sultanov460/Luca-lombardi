import { Metadata } from "next";
import { getAllProducts } from "@/lib/products";
import { Catalog } from "@/widgets/Catalog";
import { CollectionHeader } from "@/widgets/CollectionHeader";

const description =
  "The latest pieces for women and men, and new frames to go with them.";

export const metadata: Metadata = {
  title: "New in",
  description,
  alternates: { canonical: "/new-collection" },
};

export const revalidate = 300;

export default async function NewCollectionPage() {
  const products = (await getAllProducts()).filter((p) => p.isNew);
  return (
    <>
      <CollectionHeader title="New in" description={description} src="/new-collection.png" />
      <Catalog catalogData={products} />
    </>
  );
}
