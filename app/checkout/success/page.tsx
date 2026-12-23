"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { useAppDispatch } from "@/store/hooks";
import { clearCart } from "@/store/slices/cartSlice";

export default function SuccessPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(clearCart());
  }, [dispatch]);

  return (
    <Container className="flex min-h-[75svh] flex-col items-start justify-center py-16">
      <svg viewBox="0 0 64 64" width="88" height="88" fill="none" stroke="currentColor" strokeWidth="2" className="draw text-wine" aria-hidden>
        <path pathLength={1} d="M32 3a29 29 0 1 1 0 58 29 29 0 0 1 0-58Z" />
        <path pathLength={1} d="m20 33 8.5 8.5L45 24" />
      </svg>
      <h1 className="display rise mt-8 text-5xl md:text-8xl [--i:2]">
        Thank you for your order
      </h1>
      <p className="rise mt-5 max-w-[48ch] text-lg leading-relaxed text-soft [--i:3]">
        The payment went through. We have sent the order details to your email,
        and you can follow the status in your account.
      </p>
      <div className="rise mt-9 flex flex-wrap items-center gap-6 [--i:4]">
        <Link href="/orders" className="btn">View my orders</Link>
        <Link href="/" className="link font-semibold">Continue shopping</Link>
      </div>
    </Container>
  );
}
