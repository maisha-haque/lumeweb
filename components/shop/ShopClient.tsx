"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronDown,
  LayoutGrid,
  List as ListIcon,
  Plus,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { ALL_CATEGORIES } from "@/data/categories";
import {
  getAllProducts,
  getCategoryCounts,
  getDefaultProductColor,
  getProductImageForColor,
} from "@/data/products";
import {
  DEFAULT_FILTERS,
  DEFAULT_MAX_PRICE,
  DEFAULT_MIN_PRICE,
  filterProducts,
  getAvailableColors,
  getAvailableMaterials,
  sortProducts,
} from "@/lib/filters";
import { formatCompactPrice } from "@/lib/format";
import { useEscapeDialog } from "@/lib/useEscapeDialog";
import { useCartStore } from "@/store/useCartStore";
import type {
  ProductCategory,
  ProductFilterState,
  SortOption,
} from "@/types/product";
import { ActiveFilterChips } from "./ActiveFilterChips";
import { EditorialTile } from "./EditorialTile";
import { FilterSidebar } from "./FilterSidebar";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

const INITIAL_PAGE_SIZE = 8;

function buildInitialFilters(
  categoryParam: string | null,
  queryParam: string | null,
  filterParam: string | null
): ProductFilterState {
  const validCategory = ALL_CATEGORIES.find(
    (c) => c.toLowerCase() === (categoryParam ?? "").toLowerCase()
  );

  return {
    ...DEFAULT_FILTERS,
    categories: validCategory ? [validCategory] : [],
    query: queryParam ?? "",
    onlyNew: filterParam === "new",
    onlySale: filterParam === "sale",
  };
}

export function ShopClient() {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();
  const categoryParam = searchParams.get("category");
  const queryParam = searchParams.get("q");
  const filterParam = searchParams.get("filter");

  return (
    <ShopClientInner
      key={paramsKey}
      categoryParam={categoryParam}
      queryParam={queryParam}
      filterParam={filterParam}
    />
  );
}

interface ShopClientInnerProps {
  categoryParam: string | null;
  queryParam: string | null;
  filterParam: string | null;
}

function ShopClientInner({
  categoryParam,
  queryParam,
  filterParam,
}: ShopClientInnerProps) {
  const allProducts = useMemo(() => getAllProducts(), []);
  const categoryCounts = useMemo(() => getCategoryCounts(), []);
  const availableColors = useMemo(
    () => getAvailableColors(allProducts),
    [allProducts]
  );
  const availableMaterials = useMemo(
    () => getAvailableMaterials(allProducts),
    [allProducts]
  );

  const [filters, setFilters] = useState<ProductFilterState>(() =>
    buildInitialFilters(categoryParam, queryParam, filterParam)
  );
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  useEscapeDialog(mobileFiltersOpen, () => setMobileFiltersOpen(false));

  const addItem = useCartStore((state) => state.addItem);

  const filteredProducts = useMemo(
    () => filterProducts(allProducts, filters),
    [allProducts, filters]
  );

  const sortedProducts = useMemo(
    () => sortProducts(filteredProducts, sortBy),
    [filteredProducts, sortBy]
  );

  const visibleProducts = sortedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < sortedProducts.length;
  const progressPercent =
    sortedProducts.length === 0
      ? 0
      : Math.min(100, (visibleProducts.length / sortedProducts.length) * 100);

  const toggleCategory = (category: ProductCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const toggleSingleChipCategory = (category: ProductCategory | "All") => {
    if (category === "All") {
      setFilters((prev) => ({ ...prev, categories: [] }));
      return;
    }
    setFilters((prev) => ({
      ...prev,
      categories:
        prev.categories.length === 1 && prev.categories[0] === category
          ? []
          : [category],
    }));
  };

  const toggleSize = (size: string) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleColor = (color: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter((c) => c !== color)
        : [...prev.colors, color],
    }));
  };

  const toggleMaterial = (material: string) => {
    setFilters((prev) => ({
      ...prev,
      materials: prev.materials.includes(material)
        ? prev.materials.filter((m) => m !== material)
        : [...prev.materials, material],
    }));
  };

  const clearAllFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setVisibleCount(INITIAL_PAGE_SIZE);
  };

  const activeSingleCategory =
    filters.categories.length === 1 ? filters.categories[0] : null;

  return (
    <div className="pb-16 md:pb-24">
      <Container className="flex flex-col gap-7 pb-8 pt-6">
        <p className="text-[14px] leading-[1.5] text-secondary">
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          {"   /   "}
          <Link href="/shop" className="hover:text-primary">
            Shop
          </Link>
          {"   /   "}
          <span className="text-primary">
            {activeSingleCategory ??
              (filters.onlyNew
                ? "New arrivals"
                : filters.onlySale
                  ? "Sale"
                  : "Women")}
          </span>
        </p>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3">
            <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-1.1px] text-primary md:text-[72px] md:tracking-[-1.44px]">
              {filters.query.trim() ? (
                <>
                  Results for{" "}
                  <span className="italic">“{filters.query.trim()}”</span>
                </>
              ) : activeSingleCategory ? (
                <>
                  {activeSingleCategory}{" "}
                  <span className="italic">collection</span>
                </>
              ) : filters.onlySale ? (
                <>
                  Seasonal <span className="italic">sale</span>
                </>
              ) : filters.onlyNew ? (
                <>
                  New <span className="italic">arrivals</span>
                </>
              ) : (
                <>
                  Women’s <span className="italic">collection</span>
                </>
              )}
            </h1>
            <p className="text-[16px] leading-[1.5] text-secondary">
              {sortedProducts.length}{" "}
              {sortedProducts.length === 1 ? "product" : "products"} · Natural
              fabrics, made to last
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-3 text-[15px] font-medium leading-[1.2] text-primary lg:hidden cursor-pointer"
            >
              <SlidersHorizontal className="size-4" />
              <span>Filters</span>
            </button>

            <div className="relative inline-flex items-center rounded-full border border-border bg-surface pl-5 pr-4 py-[13px]">
              <label
                htmlFor="sort-select"
                className="mr-1.5 text-[15px] font-medium leading-[1.2] text-secondary"
              >
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none bg-transparent pr-6 text-[15px] font-medium leading-[1.2] text-primary focus:outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-4 size-4 text-primary"
                aria-hidden="true"
              />
            </div>

            <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`flex size-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                  viewMode === "grid"
                    ? "bg-inverse text-text-inverse"
                    : "text-primary hover:bg-canvas"
                }`}
              >
                <LayoutGrid className="size-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`flex size-10 items-center justify-center rounded-full transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-inverse text-text-inverse"
                    : "text-primary hover:bg-canvas"
                }`}
              >
                <ListIcon className="size-[18px]" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleSingleChipCategory("All")}
            className={`rounded-full px-[18px] py-[11px] text-[15px] font-medium leading-[1.2] transition-colors cursor-pointer ${
              filters.categories.length === 0
                ? "bg-inverse text-text-inverse"
                : "border border-border bg-surface text-primary hover:bg-muted"
            }`}
          >
            All
          </button>
          {ALL_CATEGORIES.map((category) => {
            const isActive = filters.categories.includes(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => toggleSingleChipCategory(category)}
                className={`rounded-full px-[18px] py-[11px] text-[15px] font-medium leading-[1.2] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-inverse text-text-inverse"
                    : "border border-border bg-surface text-primary hover:bg-muted"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </Container>

      <Container className="flex items-start gap-10">
        <aside className="hidden w-[280px] shrink-0 lg:block">
          <FilterSidebar
            filters={filters}
            categoryCounts={categoryCounts}
            availableColors={availableColors}
            availableMaterials={availableMaterials}
            onToggleCategory={toggleCategory}
            onPriceChange={(minPrice, maxPrice) =>
              setFilters((prev) => ({ ...prev, minPrice, maxPrice }))
            }
            onToggleSize={toggleSize}
            onToggleColor={toggleColor}
            onSelectRating={(minRating) =>
              setFilters((prev) => ({ ...prev, minRating }))
            }
            onToggleMaterial={toggleMaterial}
            onToggleInStock={(inStockOnly) =>
              setFilters((prev) => ({ ...prev, inStockOnly }))
            }
            onClearAll={clearAllFilters}
          />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-7">
          <ActiveFilterChips
            filters={filters}
            onRemoveCategory={toggleCategory}
            onResetPrice={() =>
              setFilters((prev) => ({
                ...prev,
                minPrice: DEFAULT_MIN_PRICE,
                maxPrice: DEFAULT_MAX_PRICE,
              }))
            }
            onRemoveSize={toggleSize}
            onRemoveColor={toggleColor}
            onResetRating={() =>
              setFilters((prev) => ({ ...prev, minRating: null }))
            }
            onRemoveMaterial={toggleMaterial}
            onResetInStock={() =>
              setFilters((prev) => ({ ...prev, inStockOnly: false }))
            }
            onResetQuery={() => setFilters((prev) => ({ ...prev, query: "" }))}
            onResetSpecialFlags={() =>
              setFilters((prev) => ({
                ...prev,
                onlyNew: false,
                onlySale: false,
              }))
            }
          />

          {sortedProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-[28px] bg-surface px-6 py-16 text-center">
              <p className="font-serif text-[36px] leading-[1.1] text-primary">
                No products match your filters
              </p>
              <p className="max-w-[420px] text-[15px] leading-[1.5] text-secondary">
                Try adjusting your price range, clearing selected colors or
                sizes, or viewing the full collection.
              </p>
              <Button variant="primary" showIcon={false} onClick={clearAllFilters}>
                Clear all filters
              </Button>
            </div>
          ) : viewMode === "grid" ? (
            <ProductGrid
              products={visibleProducts}
              columns={3}
              quickAddProductSlugs={["mara-leather-tote"]}
              trailingSlot={<EditorialTile />}
            />
          ) : (
            <div className="flex flex-col gap-4">
              {visibleProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col gap-5 rounded-[24px] bg-surface p-4 sm:flex-row sm:items-center sm:p-5"
                >
                  <Link
                    href={`/products/${product.slug}`}
                    className="relative h-[220px] w-full shrink-0 overflow-hidden rounded-[18px] bg-muted sm:h-[180px] sm:w-[148px]"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="148px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-start justify-between gap-4">
                        <Link
                          href={`/products/${product.slug}`}
                          className="text-[20px] font-semibold leading-[1.3] text-primary hover:underline"
                        >
                          {product.name}
                        </Link>
                        <span className="text-[20px] font-semibold text-primary">
                          {formatCompactPrice(product.price)}
                        </span>
                      </div>
                      <p className="text-[14px] text-secondary">
                        {product.variantSummary} · {product.material}
                      </p>
                      <p className="line-clamp-2 text-[14px] leading-[1.5] text-secondary">
                        {product.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1 text-[14px] text-secondary">
                        <Star className="size-3.5 fill-primary text-primary" />
                        {product.rating.toFixed(1)} ({product.reviewCount})
                      </span>

                      <div className="flex items-center gap-2">
                        {product.slug === "mara-leather-tote" &&
                          product.inStock && (
                          <button
                            type="button"
                            onClick={() => {
                              const defaultColor =
                                getDefaultProductColor(product);
                              addItem({
                                productId: product.id,
                                slug: product.slug,
                                name: product.name,
                                price: product.price,
                                originalPrice: product.originalPrice,
                                discountPercent: product.discountPercent,
                                image: getProductImageForColor(
                                  product,
                                  defaultColor
                                ),
                                color: defaultColor,
                                size:
                                  product.sizes.find((s) => s.inStock)?.label ??
                                  "Standard",
                                quantity: 1,
                              });
                              setAddedProductId(product.id);
                              setTimeout(() => {
                                setAddedProductId((current) =>
                                  current === product.id ? null : current
                                );
                              }, 1500);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full bg-inverse px-4 py-2 text-[13px] font-medium text-text-inverse hover:bg-inverse/90 cursor-pointer"
                          >
                            {addedProductId === product.id ? (
                              <>
                                <Check className="size-4 text-accent" />
                                <span>Added</span>
                              </>
                            ) : (
                              <>
                                <Plus className="size-4" />
                                <span>Quick add</span>
                              </>
                            )}
                          </button>
                        )}
                        <Button
                          href={`/products/${product.slug}`}
                          variant="outline"
                          showIcon={false}
                        >
                          View details
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {sortedProducts.length > 0 && (
            <div className="flex flex-col items-center gap-4 pt-6">
              <p className="text-[14px] leading-[1.5] text-secondary">
                Showing {visibleProducts.length} of {sortedProducts.length}{" "}
                {sortedProducts.length === 1 ? "product" : "products"}
              </p>
              <div className="h-1 w-[240px] overflow-hidden rounded-[4px] bg-border">
                <div
                  className="h-full rounded-[4px] bg-inverse transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              {hasMore && (
                <Button
                  variant="outline"
                  showIcon={false}
                  onClick={() => setVisibleCount((prev) => prev + 6)}
                >
                  Load more products
                </Button>
              )}
            </div>
          )}
        </div>
      </Container>

      <AnimatePresence>
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs dark:bg-black/70"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              aria-label="Product filters"
              role="dialog"
              aria-modal="true"
              className="fixed inset-y-0 left-0 z-50 flex w-[88%] max-w-[340px] flex-col overflow-y-auto bg-canvas p-6 shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-serif text-[28px] text-primary">
                  Filter products
                </span>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="flex size-10 items-center justify-center rounded-full bg-surface text-primary cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>

              <FilterSidebar
                filters={filters}
                categoryCounts={categoryCounts}
                availableColors={availableColors}
                availableMaterials={availableMaterials}
                onToggleCategory={toggleCategory}
                onPriceChange={(minPrice, maxPrice) =>
                  setFilters((prev) => ({ ...prev, minPrice, maxPrice }))
                }
                onToggleSize={toggleSize}
                onToggleColor={toggleColor}
                onSelectRating={(minRating) =>
                  setFilters((prev) => ({ ...prev, minRating }))
                }
                onToggleMaterial={toggleMaterial}
                onToggleInStock={(inStockOnly) =>
                  setFilters((prev) => ({ ...prev, inStockOnly }))
                }
                onClearAll={clearAllFilters}
              />

              <div className="mt-6 pt-4">
                <Button
                  variant="primary"
                  showIcon={false}
                  className="w-full"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Show {sortedProducts.length} results
                </Button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
