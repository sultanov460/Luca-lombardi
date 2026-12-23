"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCartOpen } from "@/store/slices/uiSlice";

export function useCheckout() {
  const items = useAppSelector((s) => s.cart.items);
  const { user } = useAppSelector((s) => s.auth);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const subtotal = items.reduce(
    (sum, item) =>
      sum + Number(String(item.price).replace(/[^0-9.]/g, "")) * item.quantity,
    0,
  );

  const checkout = async () => {
    if (!user) {
      dispatch(setCartOpen(false));
      router.push("/login?next=/cart");
      return;
    }
    setPending(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, userId: user.uid }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setError(data.error ?? "Checkout didn't start. Try again.");
    } catch {
      setError("Checkout didn't start. Check your connection and try again.");
    }
    setPending(false);
  };

  return { items, subtotal, checkout, pending, error, signedIn: !!user };
}
