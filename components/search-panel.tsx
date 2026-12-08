"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type FormEvent } from "react";

/**
 * Where the shortcuts under the search box go. Written out here instead of
 * read from the catalogue, because the header is on every page and importing
 * the catalogue would put all the product data into every page's download.
 */
const SHORTCUTS = [
  { label: "New in", href: "/new-arrivals" },
  { label: "Men", href: "/shop/men" },
  { label: "Women", href: "/shop/women" },
  { label: "Tops", href: "/shop/tops" },
  { label: "Pants", href: "/shop/pants" },
  { label: "Sweats", href: "/shop/sweats" },
  { label: "Headgear", href: "/shop/head-gear" },
];

/**
 * The box that drops down from the header when the search icon is pressed,
 * with the cursor already in it. Pressing Enter opens the results page
 * (/search?q=...), which is also where a pasted or shared search link lands.
 *
 * It closes on Escape, the cross, a tap on the dimmed page, a shortcut or a
 * search. Escape and the cross hand focus back to the search icon (the header
 * does that); the others are leaving for another page.
 */
export function SearchPanel({
  onClose,
}: {
  onClose: (options?: { restoreFocus?: boolean }) => void;
}) {
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose({ restoreFocus: true });
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const query = String(new FormData(e.currentTarget).get("q") ?? "").trim();
    if (!query) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(query)}`);
  }

  return (
    <>
      {/* The dimmed page. Tapping it closes the panel. */}
      <div
        aria-hidden="true"
        onClick={() => onClose()}
        className="fixed inset-x-0 bottom-0 top-20 z-40 bg-ink/20"
      />
      <div
        id="search-panel"
        className="popup-in fixed inset-x-0 top-20 z-40 border-b border-outline bg-surface px-4 py-6 sm:px-6 lg:px-8"
      >
        <div className="flex max-w-xl items-center gap-2">
          <form
            role="search"
            action="/search"
            onSubmit={onSubmit}
            className="min-w-0 flex-1"
          >
            <label htmlFor="search-panel-q" className="sr-only">
              Search products
            </label>
            <input
              id="search-panel-q"
              name="q"
              type="search"
              autoFocus
              autoComplete="off"
              enterKeyHint="search"
              maxLength={80}
              placeholder="Search products"
              className="w-full rounded-[18px] border border-outline bg-surface px-5 py-3 font-sans text-base text-ink placeholder:text-ink-muted transition-colors focus:border-primary"
            />
          </form>
          <button
            type="button"
            aria-label="Close search"
            onClick={() => onClose({ restoreFocus: true })}
            className="shrink-0 rounded-full p-3 text-ink transition-[background-color,scale] duration-300 ease-out hover:bg-secondary/8 active:scale-90 active:bg-secondary/8 motion-reduce:transition-none"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1 font-sans text-sm">
          {SHORTCUTS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => onClose()}
                className="block py-1.5 text-ink underline underline-offset-4 transition-colors hover:text-primary-hover"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
