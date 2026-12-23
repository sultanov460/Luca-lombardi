import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Terms of service",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfService() {
  return (
    <TextPage
      title="Terms of service"
      sections={[
        {
          heading: "Demonstration store",
          text: "This website is a portfolio project that simulates a store. The products are fictional, and nothing is shipped.",
        },
        {
          heading: "Orders",
          text: "Stock and prices are checked on the server before checkout opens. An unpaid order can be cancelled from your orders page.",
        },
        {
          heading: "Your account",
          text: "You are responsible for keeping your password private.",
        },
      ]}
    />
  );
}
