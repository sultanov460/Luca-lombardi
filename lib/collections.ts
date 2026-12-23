export const COLLECTIONS = [
  { slug: "women-collection", label: "Women" },
  { slug: "men-collection", label: "Men" },
  { slug: "sunglasses-collection", label: "Sunglasses" },
  { slug: "new-collection", label: "New in" },
];

export const collectionLabel = (slug: string) =>
  COLLECTIONS.find((c) => c.slug === slug)?.label ?? slug;
