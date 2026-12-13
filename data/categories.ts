import type { ProductCategory } from "@/types/product";
import { getAllProducts, getCategoryCounts } from "./products";

export interface CategoryTileData {
  category: ProductCategory;
  label: string;
  image: string;
  count: number;
  href: string;
}

export const ALL_CATEGORIES: ProductCategory[] = [
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Audio",
  "Watches",
  "Home & Living",
];

export function getBentoCategories(): CategoryTileData[] {
  const counts = getCategoryCounts();
  return [
    {
      category: "Apparel",
      label: "Apparel",
      image: "/images/apparel.png",
      count: counts.Apparel,
      href: "/shop?category=Apparel",
    },
    {
      category: "Accessories",
      label: "Accessories",
      image: "/images/accessories.png",
      count: counts.Accessories,
      href: "/shop?category=Accessories",
    },
    {
      category: "Home & Living",
      label: "Home & Living",
      image: "/images/home.png",
      count: counts["Home & Living"],
      href: "/shop?category=Home+%26+Living",
    },
  ];
}

export function getNewArrivalsCount(): number {
  return getAllProducts().filter((p) => p.isNew).length;
}
