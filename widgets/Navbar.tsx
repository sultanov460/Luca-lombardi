"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useEffect, useRef, useState } from "react";
import { FiHeart, FiMenu, FiSearch, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import { Sheet } from "@/components/Sheet";
import { COLLECTIONS } from "@/lib/collections";
import { firebaseAuth } from "@/lib/firebase";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setSearchQuery } from "@/store/slices/searchSlice";
import { setCartOpen } from "@/store/slices/uiSlice";

const Badge = ({ count }: { count: number }) =>
  count > 0 ? (
    <span
      key={count}
      className="beat absolute top-1 right-0 grid h-5 min-w-5 place-items-center rounded-full bg-wine px-1 text-xs font-semibold text-white"
    >
      {count > 9 ? "9+" : count}
    </span>
  ) : null;

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();

  const { user, loading } = useAppSelector((s) => s.auth);
  const { query } = useAppSelector((s) => s.search);
  const wished = useAppSelector((s) => s.wishlist.items.length);
  const inCart = useAppSelector((s) =>
    s.cart.items.reduce((total, item) => total + item.quantity, 0),
  );

  // The field is inert while closed, so it can take focus only after opening.
  useEffect(() => {
    if (searchOpen) input.current?.focus({ preventScroll: true });
  }, [searchOpen]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearchOpen(false);
    router.push("/search");
  };

  const handleLogout = async () => {
    setMenuOpen(false);
    await firebaseAuth.signOut();
    router.push("/login");
  };

  const icon =
    "relative grid size-11 place-items-center transition-colors hover:text-wine";
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <p className="bg-ink px-4 py-2 text-center text-[15px] text-white">
        Free shipping, easy returns and exchanges
      </p>
      <header className="sticky top-0 z-30 border-b border-line bg-paper">
        <div className="gutter grid h-20 grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Main" className="hidden gap-7 lg:flex">
            {COLLECTIONS.map((c) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                aria-current={pathname === `/${c.slug}` ? "page" : undefined}
                className="nav-link flex h-11 items-center font-medium"
              >
                {c.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className={`${icon} -ml-3 lg:hidden`}
          >
            <FiMenu size={24} />
          </button>

          <Link
            href="/"
            className="display text-xl tracking-[0.06em]! whitespace-nowrap sm:text-3xl"
          >
            LUCA LOMBARDI
          </Link>

          <div className="-mr-3 flex justify-end">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-expanded={searchOpen}
              aria-label={searchOpen ? "Close search" : "Search"}
              className={`${icon} max-sm:hidden`}
            >
              {searchOpen ? <FiX size={21} /> : <FiSearch size={21} />}
            </button>
            <Link
              href={user ? "/orders" : "/login"}
              aria-label={user ? "My orders" : "Sign in"}
              title={user ? "My orders" : "Sign in"}
              className={`${icon} max-sm:hidden`}
            >
              <FiUser size={21} className={loading ? "opacity-40" : ""} />
            </Link>
            <Link href="/wishlist" aria-label={`Wishlist, ${wished} saved`} className={icon}>
              <FiHeart size={21} />
              <Badge count={wished} />
            </Link>
            <button
              type="button"
              onClick={() => dispatch(setCartOpen(true))}
              aria-label={`Cart, ${inCart} items`}
              className={icon}
            >
              <FiShoppingBag size={21} />
              <Badge count={inCart} />
            </button>
          </div>
        </div>

        <div
          inert={!searchOpen}
          className={`grid transition-[grid-template-rows] duration-500 ease-lux ${searchOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
          onKeyDown={(e) => e.key === "Escape" && setSearchOpen(false)}
        >
          <form onSubmit={handleSearch} className="overflow-hidden">
            <div className="gutter flex items-center gap-4 border-t border-line py-5">
              <input
                ref={input}
                type="search"
                value={query}
                onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                placeholder="Coat, dress, sunglasses"
                aria-label="Search the store"
                className="display min-w-0 grow bg-transparent py-1 text-3xl outline-none placeholder:text-soft/60 md:text-5xl"
              />
              <button type="submit" className="btn">Search</button>
            </div>
          </form>
        </div>
      </header>

      <Sheet open={menuOpen} onClose={closeMenu} title="Menu" side="left">
        <div className="grow overflow-y-auto p-6">
          <form
            onSubmit={(e) => {
              closeMenu();
              handleSearch(e);
            }}
            className="relative"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search"
              aria-label="Search the store"
              className="field pr-14"
            />
            <button type="submit" aria-label="Search" className="absolute inset-y-0 right-1 grid w-11 place-items-center">
              <FiSearch size={20} />
            </button>
          </form>
          <nav aria-label="Mobile" className="mt-8 flex flex-col">
            {COLLECTIONS.map((c, i) => (
              <Link
                key={c.slug}
                href={`/${c.slug}`}
                onClick={closeMenu}
                style={{ "--i": i + 1 } as React.CSSProperties}
                className="display rise py-2.5 text-5xl"
              >
                {c.label}
              </Link>
            ))}
          </nav>
          <div className="mt-8 flex flex-col items-start border-t border-line pt-4 text-lg">
            {user ? (
              <>
                <Link href="/orders" onClick={closeMenu} className="flex min-h-12 items-center">My orders</Link>
                <button type="button" onClick={handleLogout} className="min-h-12">Sign out</button>
              </>
            ) : (
              <Link href="/login" onClick={closeMenu} className="flex min-h-12 items-center">Sign in</Link>
            )}
            <Link href="/contact" onClick={closeMenu} className="flex min-h-12 items-center">Contact</Link>
          </div>
        </div>
      </Sheet>
    </>
  );
};
