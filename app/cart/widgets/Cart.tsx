"use client";

import Link from "next/link";
import { Container } from "@/components/Container";
import { useCheckout } from "@/hooks/useCheckout";
import { CartLines } from "@/widgets/CartLines";

export const Cart = () => {
  const { items, subtotal, checkout, pending, error, signedIn } = useCheckout();

  if (!items.length)
    return (
      <Container className="py-24 md:py-36">
        <h1 className="display text-5xl md:text-7xl">Your cart is empty</h1>
        <p className="mt-5 max-w-[44ch] text-lg text-soft">
          Pieces you add will wait here, even if you close the page.
        </p>
        <Link href="/new-collection" className="btn mt-8">
          See what&apos;s new
        </Link>
      </Container>
    );

  return (
    <Container className="py-12 md:py-20">
      <h1 className="display mb-8 text-5xl md:text-7xl">Cart</h1>
      <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-20">
        <div className="border-y border-line">
          <CartLines />
        </div>
        <aside className="h-fit bg-mist p-7 lg:sticky lg:top-28">
          <h2 className="display text-3xl">Summary</h2>
          <dl className="mt-6 space-y-3">
            <div className="flex justify-between">
              <dt className="text-soft">Subtotal</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-soft">Shipping</dt>
              <dd>Free</dd>
            </div>
            <div className="flex justify-between border-t border-ink/15 pt-4 text-lg font-semibold">
              <dt>Total</dt>
              <dd>${subtotal.toFixed(2)}</dd>
            </div>
          </dl>
          {error && <p role="alert" className="alert-error mt-5">{error}</p>}
          <button type="button" onClick={checkout} disabled={pending} className="btn mt-6 w-full">
            {pending ? "Opening checkout" : signedIn ? "Checkout" : "Sign in to check out"}
          </button>
          <p className="mt-4 text-center text-[15px] text-soft">
            Payment is handled by Stripe.
          </p>
        </aside>
      </div>
    </Container>
  );
};
