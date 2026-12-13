"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useEscapeDialog } from "@/lib/useEscapeDialog";

interface NavItem {
  label: string;
  href: string;
  isSale?: boolean;
}

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  navItems: NavItem[];
  onSearchSubmit: (query: string) => void;
}

export function MobileNavDrawer({
  open,
  onClose,
  navItems,
  onSearchSubmit,
}: MobileNavDrawerProps) {
  const [query, setQuery] = useState("");
  useEscapeDialog(open, onClose);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearchSubmit(query);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/45 backdrop-blur-xs dark:bg-black/70"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            aria-label="Mobile navigation"
            role="dialog"
            aria-modal="true"
            className="fixed inset-y-0 left-0 z-50 flex w-[85%] max-w-[340px] flex-col justify-between bg-canvas p-6 shadow-xl"
          >
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  onClick={onClose}
                  className="font-serif text-[34px] leading-[1.1] tracking-[-0.4px] text-primary"
                >
                  lumé.
                </Link>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="flex size-10 items-center justify-center rounded-full bg-surface text-primary cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="flex h-11 items-center gap-2.5 rounded-full border border-border bg-surface pl-4 pr-3 focus-within:border-primary"
              >
                <Search className="size-[18px] shrink-0 text-secondary" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products…"
                  aria-label="Search products"
                  className="w-full bg-transparent text-[14px] text-primary placeholder:text-secondary focus:outline-none focus-visible:outline-none"
                />
              </form>

              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    className={`rounded-full px-4 py-3 text-[16px] font-medium transition-colors hover:bg-surface ${
                      item.isSale ? "text-sale" : "text-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex flex-col gap-2 border-t border-border pt-4 text-[14px] text-secondary">
              <Link
                href="/wishlist"
                onClick={onClose}
                className="py-1.5 text-primary hover:underline"
              >
                Wishlist
              </Link>
              <Link
                href="/cart"
                onClick={onClose}
                className="py-1.5 text-primary hover:underline"
              >
                Shopping bag
              </Link>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
