import productsData from "./products.json";
import type { Product, ProductCategory } from "@/types/product";

const products: Product[] = productsData as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getTotalProductCount(): number {
  return products.length;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

const BEST_SELLER_ORDER = [
  "cloud-runner-sneaker",
  "mara-leather-tote",
  "halo-anc-headphones",
  "solo-classic-36mm",
  "fjord-chunky-knit",
];

const MARA_RECOMMENDED_ORDER = [
  "riva-cat-eye-shades",
  "solo-classic-36mm",
  "fjord-chunky-knit",
  "cloud-runner-sneaker",
];

export function getBestSellers(category?: ProductCategory | "All"): Product[] {
  const bestSellers = products.filter((product) => product.bestSeller);
  if (!category || category === "All") {
    return [...bestSellers].sort((a, b) => {
      const idxA = BEST_SELLER_ORDER.indexOf(a.slug);
      const idxB = BEST_SELLER_ORDER.indexOf(b.slug);
      return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    });
  }
  return bestSellers.filter((product) => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured);
}

export function getRelatedProducts(
  currentProduct: Product,
  limit = 4
): Product[] {
  if (currentProduct.slug === "mara-leather-tote") {
    const ordered = MARA_RECOMMENDED_ORDER.map((slug) =>
      getProductBySlug(slug)
    ).filter((item): item is Product => Boolean(item));
    if (ordered.length > 0) {
      return ordered.slice(0, limit);
    }
  }

  const others = products.filter((item) => item.id !== currentProduct.id);
  const sameCategory = others.filter(
    (item) => item.category === currentProduct.category
  );
  const rest = others.filter(
    (item) => item.category !== currentProduct.category
  );
  return [...sameCategory, ...rest].slice(0, limit);
}

export function getDefaultProductColor(product: Product): string {
  const matchingDefault = product.colors.find(
    (color) => color.image === product.images[0]
  );
  return matchingDefault?.name ?? product.colors[0]?.name ?? "Default";
}

export function getProductImageForColor(
  product: Product,
  colorName?: string
): string {
  const fallback = product.images[0] ?? "/images/tote.png";
  if (!colorName) return fallback;
  const matched = product.colors.find((color) => color.name === colorName);
  return matched?.image ?? fallback;
}

export function getCategoryCounts(): Record<ProductCategory, number> {
  const counts: Record<ProductCategory, number> = {
    Apparel: 0,
    Bags: 0,
    Footwear: 0,
    Accessories: 0,
    Audio: 0,
    Watches: 0,
    "Home & Living": 0,
  };

  for (const product of products) {
    counts[product.category] += 1;
  }

  return counts;
}
