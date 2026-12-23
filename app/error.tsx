"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Container } from "@/components/Container";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => console.error(error), [error]);
  return (
    <Container className="py-24 md:py-36">
      <h1 className="display text-5xl md:text-8xl">Something came undone</h1>
      <p className="mt-5 max-w-[44ch] text-lg text-soft">
        The page didn&apos;t load. Your cart is safe.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <button type="button" onClick={reset} className="btn">
          Try again
        </button>
        <Link href="/" className="link font-semibold">
          Back to the home page
        </Link>
      </div>
    </Container>
  );
}
