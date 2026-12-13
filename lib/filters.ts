import type {
  Product,
  ProductColor,
  ProductFilterState,
  SortOption,
} from "@/types/product";

export const DEFAULT_MIN_PRICE = 50;
export const DEFAULT_MAX_PRICE = 250;
export const PRICE_SLIDER_MAX = 300;

export const DEFAULT_FILTERS: ProductFilterState = {
  categories: [],
  minPrice: DEFAULT_MIN_PRICE,
  maxPrice: DEFAULT_MAX_PRICE,
  sizes: [],
  colors: [],
  minRating: null,
  materials: [],
  inStockOnly: false,
  query: "",
  onlyNew: false,
  onlySale: false,
};

export function filterProducts(
  products: Product[],
  filters: ProductFilterState
): Product[] {
  const query = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.category)
    ) {
      return false;
    }

    if (product.price < filters.minPrice || product.price > filters.maxPrice) {
      return false;
    }

    if (filters.sizes.length > 0) {
      const productSizes = product.sizes.map((s) => s.label);
      const hasSize = filters.sizes.some((size) => productSizes.includes(size));
      if (!hasSize) return false;
    }

    if (filters.colors.length > 0) {
      const productColors = product.colors.map((c) => c.name);
      const hasColor = filters.colors.some((color) =>
        productColors.includes(color)
      );
      if (!hasColor) return false;
    }

    if (filters.minRating !== null && product.rating < filters.minRating) {
      return false;
    }

    if (
      filters.materials.length > 0 &&
      !filters.materials.includes(product.material)
    ) {
      return false;
    }

    if (filters.inStockOnly && !product.inStock) {
      return false;
    }

    if (filters.onlyNew && !product.isNew) {
      return false;
    }

    if (filters.onlySale && !product.discountPercent) {
      return false;
    }

    if (query) {
      const haystack = [
        product.name,
        product.category,
        product.description,
        product.material,
        ...product.colors.map((c) => c.name),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });
}

export function sortProducts(
  products: Product[],
  sortBy: SortOption
): Product[] {
  const copy = [...products];

  switch (sortBy) {
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "rating":
      return copy.sort((a, b) => b.rating - a.rating);
    case "featured":
    default:
      return copy.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        if (a.bestSeller !== b.bestSeller) return a.bestSeller ? -1 : 1;
        return b.reviewCount - a.reviewCount;
      });
  }
}

export function getAvailableColors(products: Product[]): ProductColor[] {
  const map = new Map<string, ProductColor>();
  for (const product of products) {
    for (const color of product.colors) {
      if (!map.has(color.name)) {
        map.set(color.name, color);
      }
    }
  }
  return Array.from(map.values());
}

export function getAvailableMaterials(products: Product[]): string[] {
  return Array.from(new Set(products.map((p) => p.material))).sort();
}
