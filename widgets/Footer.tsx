import Link from "next/link";
import { COLLECTIONS } from "@/lib/collections";

const columns = [
  {
    title: "Shop",
    links: COLLECTIONS.map((c) => ({ label: c.label, href: `/${c.slug}` })),
  },
  {
    title: "Help",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "My orders", href: "/orders" },
      { label: "+1 (773) 303-6006", href: "tel:+17733036006" },
      { label: "info@lombardi.com", href: "mailto:info@lombardi.com" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Terms of service", href: "/terms-of-service" },
      { label: "Privacy policy", href: "/privacy-policy" },
    ],
  },
];

export const Footer = () => (
  <footer className="overflow-hidden bg-wine pt-16 text-white md:pt-24">
    <div className="gutter grid grid-cols-2 gap-10 md:grid-cols-3">
      {columns.map((column) => (
        <div key={column.title}>
          <h2 className="mb-3 text-white/75">{column.title}</h2>
          <ul>
            {column.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="inline-flex min-h-11 items-center">
                  <span className="nav-link">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <Link
      href="/"
      aria-label="Luca Lombardi, home"
      className="display reveal mt-16 block text-center text-[12.6vw] leading-[0.9]! whitespace-nowrap md:mt-24"
    >
      Luca Lombardi
    </Link>
    <p className="gutter py-6 text-[15px] text-white/75">
      © {new Date().getFullYear()} Luca Lombardi. A portfolio project by Rafiq
      Sultanov.
    </p>
  </footer>
);
