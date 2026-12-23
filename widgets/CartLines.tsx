"use client";

import Image from "next/image";
import Link from "next/link";
import { FiMinus, FiPlus } from "react-icons/fi";
import { collectionLabel } from "@/lib/collections";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { addToCart, decreaseQuantity, removeFromCart } from "@/store/slices/cartSlice";

export const CartLines = ({ onNavigate }: { onNavigate?: () => void }) => {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const step =
    "grid size-11 place-items-center transition-colors hover:bg-mist disabled:cursor-not-allowed disabled:opacity-35";

  return (
    <ul className="divide-y divide-line">
      {items.map((item) => {
        const size = item.sizes[0];
        const key = { id: item.id, sizeId: size.id };
        const atMax = item.quantity >= size.stock;
        return (
          <li key={`${item.id}-${size.id}`} className="rise flex gap-4 py-5">
            <Link
              href={`/${item.collection}/${item.id}`}
              onClick={onNavigate}
              className="relative aspect-4/5 w-24 shrink-0 self-start overflow-hidden bg-mist sm:w-28"
            >
              {item.src && (
                <Image src={item.src} alt="" fill sizes="120px" className="object-cover object-top" />
              )}
            </Link>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex justify-between gap-4">
                <h3 className="leading-snug font-medium">{item.title}</h3>
                <p className="shrink-0">{item.price}</p>
              </div>
              <p className="mt-1 text-soft">
                {collectionLabel(item.collection)}, size {size.label}
              </p>
              <div className="mt-auto flex items-center justify-between pt-3">
                <div className="flex items-center border border-line">
                  <button type="button" onClick={() => dispatch(decreaseQuantity(key))} aria-label={`One less ${item.title}`} className={step}>
                    <FiMinus />
                  </button>
                  <span className="min-w-6 text-center" aria-live="polite">{item.quantity}</span>
                  <button type="button" onClick={() => dispatch(addToCart(item))} disabled={atMax} aria-label={`One more ${item.title}`} className={step}>
                    <FiPlus />
                  </button>
                </div>
                <button type="button" onClick={() => dispatch(removeFromCart(key))} aria-label={`Remove ${item.title}`} className="min-h-11 text-soft hover:text-wine">
                  <span className="link">Remove</span>
                </button>
              </div>
              {atMax && <p className="mt-2 text-[15px] text-wine">That&apos;s all we have in this size.</p>}
            </div>
          </li>
        );
      })}
    </ul>
  );
};
