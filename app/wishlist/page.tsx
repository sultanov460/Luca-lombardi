import type { Metadata } from "next";
import { Wishlist } from "@/widgets/Wishlist";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return <Wishlist />;
}
