"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, Heart, Plus, Star } from "lucide-react";
import { useState } from "react";
import {
  getDefaultProductColor,
  getProductImageForColor,
} from "@/data/products";
import { formatCompactPrice } from "@/lib/format";
import { useHasMounted } from "@/lib/useHasMounted";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  showQuickAdd = false,
  className = "",
}: ProductCardProps) {
  const hasMounted = useHasMounted();
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) =>
    state.productIds.includes(product.id)
  );
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = hasMounted && isWishlisted;
  const isSaleBadge =
    Boolean(product.discountPercent) ||
    Boolean(product.badge && product.badge.startsWith("-"));

  const handleQuickAdd = () => {
    const defaultColor = getDefaultProductColor(product);
    const defaultSize =
      product.sizes.find((s) => s.inStock)?.label ??
      product.sizes[0]?.label ??
      "Standard";

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      discountPercent: product.discountPercent,
      image: getProductImageForColor(product, defaultColor),
      color: defaultColor,
      size: defaultSize,
      quantity: 1,
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <article className={`group flex w-full flex-col gap-[14px] ${className}`}>
      <div className="relative aspect-[312/380] w-full overflow-hidden rounded-[24px] bg-muted">
        <Link
          href={`/products/${product.slug}`}
          className="block size-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 312px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {product.badge && (
          <span
            className={`pointer-events-none absolute left-4 top-4 rounded-full px-3 py-[6px] text-[13px] font-medium leading-[1.2] ${
              isSaleBadge
                ? "bg-sale text-on-sale"
                : "bg-accent text-on-accent"
            }`}
          >
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          className="absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-surface text-primary transition-transform hover:scale-105 cursor-pointer"
        >
          <Heart
            className={`size-[18px] ${
              wishlisted ? "fill-primary text-primary" : "text-primary"
            }`}
          />
        </button>

        {showQuickAdd && product.inStock && (
          <button
            type="button"
            onClick={handleQuickAdd}
            className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-inverse px-4 py-2.5 text-[13px] font-medium leading-[1.2] text-text-inverse transition-colors hover:bg-inverse/90 cursor-pointer"
          >
            {justAdded ? (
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
      </div>

      <div className="flex flex-col gap-2 px-1 pt-1">
        <div className="flex items-start justify-between gap-2 text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
          <Link
            href={`/products/${product.slug}`}
            className="truncate hover:underline"
          >
            {product.name}
          </Link>
          <span className="shrink-0">{formatCompactPrice(product.price)}</span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[14px] leading-[1.5] text-secondary">
          <span className="truncate">{product.variantSummary}</span>
          <span className="flex shrink-0 items-center gap-1">
            <Star className="size-[14px] fill-primary text-primary" />
            <span>
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </span>
        </div>

        <div
          className="flex h-5 w-[60px] items-center gap-1.5 pt-1"
          aria-label="Available colors"
        >
          {product.colors.slice(0, 3).map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="size-4 shrink-0 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
