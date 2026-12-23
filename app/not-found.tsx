import { EmptyState } from "@/components/EmptyState";

export default function NotFound() {
  return (
    <EmptyState
      title="This page is out of season"
      text="The address is wrong, or the piece is no longer in the collection."
      action={{ label: "See what's new", href: "/new-collection" }}
      src="/men/beige-suede.png"
    />
  );
}
