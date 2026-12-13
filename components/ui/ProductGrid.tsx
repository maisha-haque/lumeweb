import type { ReactNode } from "react";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  showQuickAdd?: boolean;
  quickAddProductSlugs?: string[];
  trailingSlot?: ReactNode;
  className?: string;
}

export function ProductGrid({
  products,
  columns = 4,
  showQuickAdd = false,
  quickAddProductSlugs,
  trailingSlot,
  className = "",
}: ProductGridProps) {
  const gridCols =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-12"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7";

  return (
    <div className={`grid w-full ${gridCols} ${className}`}>
      {products.map((product) => {
        const cardQuickAdd = quickAddProductSlugs
          ? quickAddProductSlugs.includes(product.slug)
          : showQuickAdd;

        return (
          <ProductCard
            key={product.id}
            product={product}
            showQuickAdd={cardQuickAdd}
          />
        );
      })}
      {trailingSlot}
    </div>
  );
}
