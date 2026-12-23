"use client";

import clsx from "clsx";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { Product } from "@/types/product";

interface Props {
  product: Product;
  className?: string;
}

export const WishlistButton = ({ product, className }: Props) => {
  const dispatch = useAppDispatch();
  const saved = useAppSelector((s) =>
    s.wishlist.items.some((item) => item.id === product.id),
  );
  const Icon = saved ? FaHeart : FaRegHeart;

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleWishlist(product))}
      aria-pressed={saved}
      aria-label={`${saved ? "Remove" : "Save"} ${product.title}`}
      className={clsx(
        "grid size-11 place-items-center transition-colors hover:text-wine",
        saved && "text-wine",
        className,
      )}
    >
      <Icon key={String(saved)} size={18} className={clsx(saved && "beat")} />
    </button>
  );
};
