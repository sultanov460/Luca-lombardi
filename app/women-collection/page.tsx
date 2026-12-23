import { Metadata } from "next";
import { getProductsByCollection } from "@/lib/products";
import { Catalog } from "@/widgets/Catalog";
import { CollectionHeader } from "@/widgets/CollectionHeader";

export const metadata: Metadata = {
  title: "Women",
  description: "Tailoring, silk and cashmere, from the first meeting to the last dance.",
  alternates: { canonical: "/women-collection" },
};

// Refresh stock and prices every five minutes.
export const revalidate = 300;

export default async function Page() {
  return (
    <>
      <CollectionHeader
        title="Women"
        description="Tailoring, silk and cashmere, from the first meeting to the last dance."
        src="/women-collection.png"
      />
      <Catalog catalogData={await getProductsByCollection("women-collection")} />
    </>
  );
}
