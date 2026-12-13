"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ALL_CATEGORIES } from "@/data/categories";
import { getCategoryCounts } from "@/data/products";
import { useHasMounted } from "@/lib/useHasMounted";
import { useCartStore } from "@/store/useCartStore";
import { Container } from "./Container";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { ThemeToggle } from "./ThemeToggle";

const ANNOUNCEMENTS = [
  "Free shipping on orders over $75  —  The Linen Edit is here",
  "30-day easy returns  —  Complimentary carbon-neutral delivery",
];

const NAV_ITEMS = [
  { label: "Shop", href: "/shop" },
  { label: "New in", href: "/shop?filter=new" },
  { label: "Collections", href: "/shop", hasDropdown: true },
  { label: "Journal", href: "/products/isla-linen-shirt#story" },
  { label: "Sale", href: "/shop?filter=sale", isSale: true },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const hasMounted = useHasMounted();

  const cartItemCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const collectionsRef = useRef<HTMLDivElement>(null);

  const categoryCounts = getCategoryCounts();

  useEffect(() => {
    if (!collectionsOpen) return;

    const handleOutside = (event: MouseEvent) => {
      if (
        collectionsRef.current &&
        !collectionsRef.current.contains(event.target as Node)
      ) {
        setCollectionsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCollectionsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [collectionsOpen]);

  const handleSearch = (queryValue: string) => {
    const trimmed = queryValue.trim();
    if (trimmed) {
      router.push(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleSearch(searchQuery);
  };

  return (
    <header className="w-full">
      <div className="bg-panel text-on-panel dark:border-b dark:border-border">
        <Container className="flex items-center justify-between py-2.5 text-[13px] font-medium leading-[1.2]">
          <p className="hidden whitespace-nowrap sm:block">EN · USD $</p>

          <div className="mx-auto flex items-center gap-2.5 sm:mx-0">
            <button
              type="button"
              onClick={() =>
                setAnnouncementIdx(
                  (prev) =>
                    (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length
                )
              }
              aria-label="Previous announcement"
              className="flex size-4 items-center justify-center opacity-80 hover:opacity-100 cursor-pointer"
            >
              <ChevronLeft className="size-3" />
            </button>
            <p className="truncate text-center whitespace-pre">
              {ANNOUNCEMENTS[announcementIdx]}
            </p>
            <button
              type="button"
              onClick={() =>
                setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)
              }
              aria-label="Next announcement"
              className="flex size-4 items-center justify-center opacity-80 hover:opacity-100 cursor-pointer"
            >
              <ChevronRight className="size-3" />
            </button>
          </div>

          <p className="hidden whitespace-pre sm:block">
            <Link href="/shop" className="hover:underline">
              Track order
            </Link>
            {"   ·   "}
            <Link href="/#service-highlights" className="hover:underline">
              Help
            </Link>
          </p>
        </Container>
      </div>

      <Container className="flex items-center justify-between gap-4 py-5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="flex size-10 items-center justify-center rounded-full bg-surface text-primary lg:hidden cursor-pointer"
          >
            <Menu className="size-5" />
          </button>

          <Link
            href="/"
            className="font-serif text-[32px] leading-[1.1] tracking-[-0.4px] text-primary md:text-[40px]"
          >
            lumé.
          </Link>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1.5 rounded-full bg-surface p-1.5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            if (item.hasDropdown) {
              return (
                <div key={item.label} ref={collectionsRef} className="relative">
                  <button
                    type="button"
                    aria-expanded={collectionsOpen}
                    aria-haspopup="true"
                    onClick={() => setCollectionsOpen((prev) => !prev)}
                    className={`inline-flex items-center gap-1 rounded-full px-[18px] py-2.5 text-[15px] font-medium leading-[1.2] whitespace-nowrap transition-colors cursor-pointer ${
                      collectionsOpen
                        ? "bg-canvas text-primary"
                        : "text-primary hover:bg-canvas"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`size-[14px] transition-transform ${
                        collectionsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {collectionsOpen && (
                    <div
                      role="menu"
                      aria-label="Collections menu"
                      className="absolute left-0 top-full z-40 mt-3 w-[260px] rounded-[24px] border border-border bg-surface p-2 shadow-summary"
                    >
                      <Link
                        href="/shop"
                        role="menuitem"
                        onClick={() => setCollectionsOpen(false)}
                        className="flex items-center justify-between rounded-[14px] px-3.5 py-2.5 text-[14px] font-semibold text-primary transition-colors hover:bg-canvas"
                      >
                        <span>All collections</span>
                      </Link>
                      <div className="my-1 h-px bg-border" />
                      {ALL_CATEGORIES.map((category) => (
                        <Link
                          key={category}
                          href={`/shop?category=${encodeURIComponent(category)}`}
                          role="menuitem"
                          onClick={() => setCollectionsOpen(false)}
                          className="flex items-center justify-between rounded-[14px] px-3.5 py-2 text-[14px] text-primary transition-colors hover:bg-canvas"
                        >
                          <span>{category}</span>
                          <span className="text-[12px] text-secondary">
                            {categoryCounts[category]}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            const isActive =
              item.label === "Shop" &&
              (pathname === "/" || pathname === "/shop");

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`inline-flex items-center gap-1 rounded-full px-[18px] py-2.5 text-[15px] font-medium leading-[1.2] whitespace-nowrap transition-colors ${
                  isActive
                    ? "bg-inverse text-text-inverse"
                    : item.isSale
                      ? "text-sale hover:bg-canvas"
                      : "text-primary hover:bg-canvas"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden h-11 w-[200px] items-center gap-2.5 rounded-full border border-border bg-surface pl-4 pr-3 transition-colors focus-within:border-primary xl:w-[220px] md:flex"
          >
            <Search className="size-[18px] shrink-0 text-secondary" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products…"
              aria-label="Search products"
              className="w-full bg-transparent text-[14px] leading-[1.5] text-primary placeholder:text-secondary focus:outline-none focus-visible:outline-none"
            />
          </form>

          <ThemeToggle />

          <Link
            href="/shop"
            aria-label="Account"
            className="hidden size-11 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-surface/80 sm:flex"
          >
            <User className="size-5" />
          </Link>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="flex size-11 items-center justify-center rounded-full bg-surface text-primary transition-colors hover:bg-surface/80"
          >
            <Heart className="size-5" />
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping bag with ${hasMounted ? cartItemCount : 0} items`}
            className="relative flex size-11 items-center justify-center rounded-full bg-inverse text-text-inverse transition-colors hover:bg-inverse/90"
          >
            <ShoppingBag className="size-5" />
            {hasMounted && cartItemCount > 0 && (
              <span className="absolute -right-0.5 -top-1 flex size-[18px] items-center justify-center rounded-full bg-accent text-[11px] font-medium leading-[1.2] text-on-accent">
                {cartItemCount}
              </span>
            )}
          </Link>
        </div>
      </Container>

      <MobileNavDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        navItems={NAV_ITEMS}
        onSearchSubmit={handleSearch}
      />
    </header>
  );
}
