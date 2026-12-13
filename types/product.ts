export type ProductCategory =
  | "Apparel"
  | "Bags"
  | "Footwear"
  | "Accessories"
  | "Audio"
  | "Watches"
  | "Home & Living";

export type ProductBadge = "New in" | "Best seller" | string;

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSize {
  label: string;
  detail?: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  badge?: ProductBadge;
  category: ProductCategory;
  subCategory?: string;
  variantSummary: string;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  material: string;
  inStock: boolean;
  stockCount?: number;
  featured: boolean;
  bestSeller: boolean;
  isNew: boolean;
  rating: number;
  reviewCount: number;
  details: string[];
}

export interface ProductReview {
  id: string;
  productId: string;
  author: string;
  initial: string;
  rating: number;
  title: string;
  body: string;
  dateLabel: string;
  variantLabel: string;
  photos?: string[];
}

export type SortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "rating";

export interface ProductFilterState {
  categories: ProductCategory[];
  minPrice: number;
  maxPrice: number;
  sizes: string[];
  colors: string[];
  minRating: number | null;
  materials: string[];
  inStockOnly: boolean;
  query: string;
  onlyNew?: boolean;
  onlySale?: boolean;
}
