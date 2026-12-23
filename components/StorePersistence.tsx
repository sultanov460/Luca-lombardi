"use client";

import { useEffect, useRef } from "react";
import { useCookies } from "react-cookie";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setCart } from "@/store/slices/cartSlice";
import { setWishlist } from "@/store/slices/wishlistSlice";
import { CartProduct, Product } from "@/types/product";

function load<T>(key: string): T[] | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage is blocked or full: the cart still works for this visit.
  }
}

/** Keeps the cart and the wishlist in localStorage between visits. */
export const StorePersistence = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart.items);
  const wishlist = useAppSelector((state) => state.wishlist.items);
  // Carts used to live in a cookie, which overflows after a few items.
  const [cookies, , removeCookie] = useCookies(["cart"]);
  const loaded = useRef(false);

  useEffect(() => {
    const savedCart =
      load<CartProduct>("cart") ??
      (Array.isArray(cookies.cart) ? (cookies.cart as CartProduct[]) : null);
    if (savedCart) dispatch(setCart(savedCart));
    const savedWishlist = load<Product>("wishlist");
    if (savedWishlist) dispatch(setWishlist(savedWishlist));
    if (cookies.cart) removeCookie("cart", { path: "/" });
    // Runs once on load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // The first pass sees the empty store, before the saved data arrives.
    if (!loaded.current) {
      loaded.current = true;
      return;
    }
    save("cart", cart);
    save("wishlist", wishlist);
  }, [cart, wishlist]);

  return null;
};
