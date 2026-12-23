import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <TextPage
      title="A fashion house that exists on screen"
      sections={[
        {
          heading: "The project",
          text: "Luca Lombardi is a portfolio project: a complete online fashion store built to show how one works from the first photo to the confirmed payment. The brand and its pieces are fictional.",
        },
        {
          heading: "What works",
          text: "You can browse and search the collections, save pieces, choose a size, sign in, go through Stripe checkout and follow your orders.",
        },
        {
          heading: "How it is built",
          text: "Next.js, TypeScript, Redux Toolkit, Tailwind CSS, Firebase for accounts and products, and Stripe for payments.",
        },
      ]}
    />
  );
}
