import type { Metadata } from "next";
import { TextPage } from "@/components/TextPage";

export const metadata: Metadata = {
  title: "Privacy policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicy() {
  return (
    <TextPage
      title="Privacy policy"
      sections={[
        {
          heading: "Account",
          text: "Your email and sign-in are handled by Firebase Authentication, a Google service. We never see your password.",
        },
        {
          heading: "Orders",
          text: "We store the pieces, sizes, total and status of each order together with your account ID.",
        },
        {
          heading: "Payment",
          text: "Card details are entered on Stripe\u2019s page and never reach our servers.",
        },
        {
          heading: "Contact form",
          text: "Your name, email, phone and message are sent to our inbox so that we can reply.",
        },
        {
          heading: "On your device",
          text: "The cart and wishlist are kept in your browser. Clearing site data removes them. A cookie keeps you signed in.",
        },
      ]}
    />
  );
}
