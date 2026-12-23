import type { Metadata } from "next";
import { Cart } from "./widgets/Cart";

export const metadata: Metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return <Cart />;
}
