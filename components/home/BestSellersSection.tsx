"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { getAllProducts, getBestSellers } from "@/data/products";
import type { ProductCategory } from "@/types/product";

type BestSellerFilter = "All" | Extract<ProductCategory, "Footwear" | "Bags" | "Audio" | "Watches">;

const FILTER_CHIPS: BestSellerFilter[] = [
  "All",
  "Footwear",
  "Bags",
  "Audio",
  "Watches",
];

export function BestSellersSection() {
  const [activeCategory, setActiveCategory] =
    useState<BestSellerFilter>("All");
  const [offset, setOffset] = useState(0);

  const matchingProducts = useMemo(() => {
    if (activeCategory === "All") {
      return getBestSellers("All");
    }
    const categoryBest = getBestSellers(activeCategory);
    if (categoryBest.length >= 4) {
      return categoryBest;
    }
    return getAllProducts().filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const visibleProducts = useMemo(() => {
    if (matchingProducts.length <= 4) {
      return matchingProducts;
    }
    const items = [];
    for (let i = 0; i < 4; i++) {
      items.push(matchingProducts[(offset + i) % matchingProducts.length]);
    }
    return items;
  }, [matchingProducts, offset]);

  const canRotate = matchingProducts.length > 4;

  const handleCategoryChange = (chip: BestSellerFilter) => {
    setActiveCategory(chip);
    setOffset(0);
  };

  return (
    <Section id="best-sellers" className="pt-12">
      <SectionHeader
        eyebrow="Curated for you"
        title={
          <>
            Best sellers <span className="italic">this week</span>
          </>
        }
        action={
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_CHIPS.map((chip) => {
              const isActive = activeCategory === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleCategoryChange(chip)}
                  className={`rounded-full px-[18px] py-3 text-[15px] font-medium leading-[1.2] transition-colors cursor-pointer ${
                    isActive
                      ? "bg-inverse text-text-inverse"
                      : "border border-border bg-surface text-primary hover:bg-canvas"
                  }`}
                >
                  {chip}
                </button>
              );
            })}

            <div className="hidden w-4 sm:block" aria-hidden="true" />

            <button
              type="button"
              onClick={() =>
                setOffset(
                  (prev) =>
                    (prev - 1 + matchingProducts.length) %
                    matchingProducts.length
                )
              }
              disabled={!canRotate}
              aria-label="Previous best sellers"
              className="flex size-12 items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors hover:bg-canvas disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="size-5" />
            </button>

            <button
              type="button"
              onClick={() =>
                setOffset((prev) => (prev + 1) % matchingProducts.length)
              }
              disabled={!canRotate}
              aria-label="Next best sellers"
              className="flex size-12 items-center justify-center rounded-full bg-inverse text-text-inverse transition-colors hover:bg-inverse/90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        }
        className="mb-10"
      />

      <ProductGrid
        products={visibleProducts}
        columns={4}
        quickAddProductSlugs={["mara-leather-tote"]}
      />
    </Section>
  );
}
