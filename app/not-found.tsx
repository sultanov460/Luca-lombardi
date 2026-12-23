import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-24 md:py-36">
      <h1 className="display text-5xl md:text-8xl">This page is out of season</h1>
      <p className="mt-5 max-w-[44ch] text-lg text-soft">
        The address is wrong, or the piece is no longer in the collection.
      </p>
      <Link href="/new-collection" className="btn mt-8">
        See what&apos;s new
      </Link>
    </Container>
  );
}
