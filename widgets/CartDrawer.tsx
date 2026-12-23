"use client";

import Link from "next/link";
import { Sheet } from "@/components/Sheet";
import { useCheckout } from "@/hooks/useCheckout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCartOpen } from "@/store/slices/uiSlice";
import { CartLines } from "./CartLines";

export const CartDrawer = () => {
  const open = useAppSelector((s) => s.ui.cartOpen);
  const dispatch = useAppDispatch();
  const { items, subtotal, checkout, pending, error, signedIn } = useCheckout();
  const close = () => dispatch(setCartOpen(false));

  return (
    <Sheet open={open} onClose={close} title="Cart" side="right">
      {items.length ? (
        <>
          <div className="grow overflow-y-auto px-6">
            <CartLines onNavigate={close} />
          </div>
          <div className="border-t border-line p-6">
            <p className="mb-4 flex justify-between text-lg font-semibold">
              Subtotal <span>${subtotal.toFixed(2)}</span>
            </p>
            {error && <p role="alert" className="alert-error mb-4">{error}</p>}
            <button type="button" onClick={checkout} disabled={pending} className="btn w-full">
              {pending ? "Opening checkout" : signedIn ? "Checkout" : "Sign in to check out"}
            </button>
            <Link href="/cart" onClick={close} className="mt-3 flex min-h-11 items-center justify-center font-medium">
              <span className="link">View cart</span>
            </Link>
          </div>
        </>
      ) : (
        <div className="flex grow flex-col items-start justify-center gap-6 px-6">
          <p className="display text-4xl">Your cart is empty</p>
          <Link href="/new-collection" onClick={close} className="btn">
            See what&apos;s new
          </Link>
        </div>
      )}
    </Sheet>
  );
};
