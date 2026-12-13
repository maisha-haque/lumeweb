"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useMemo } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import {
  getAllProducts,
  getDefaultProductColor,
  getProductImageForColor,
} from "@/data/products";
import { formatCompactPrice } from "@/lib/format";
import { useHasMounted } from "@/lib/useHasMounted";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";

export function WishlistClient() {
  const hasMounted = useHasMounted();
  const productIds = useWishlistStore((state) => state.productIds);
  const removeFromWishlist = useWishlistStore(
    (state) => state.removeFromWishlist
  );
  const clearWishlist = useWishlistStore((state) => state.clearWishlist);
  const addItem = useCartStore((state) => state.addItem);

  const savedProducts = useMemo(() => {
    if (!hasMounted) return [];
    const all = getAllProducts();
    return all.filter((p) => productIds.includes(p.id));
  }, [hasMounted, productIds]);

  const handleMoveToBag = (productId: string) => {
    const product = savedProducts.find((p) => p.id === productId);
    if (!product || !product.inStock) return;

    const defaultColor = getDefaultProductColor(product);
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      discountPercent: product.discountPercent,
      image: getProductImageForColor(product, defaultColor),
      color: defaultColor,
      size:
        product.sizes.find((s) => s.inStock)?.label ??
        product.sizes[0]?.label ??
        "Standard",
      quantity: 1,
    });
    removeFromWishlist(product.id);
  };

  return (
    <div>
      <Container className="flex flex-col justify-between gap-4 pb-8 pt-6 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-3">
          <p className="text-[14px] leading-[1.5] text-secondary">
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            {"   /   "}
            <span className="text-primary">Wishlist</span>
          </p>
          <h1 className="font-serif text-[48px] leading-[1.05] tracking-[-1.2px] text-primary md:text-[72px] md:tracking-[-1.44px]">
            Saved <span className="italic">pieces</span> (
            {hasMounted ? savedProducts.length : 0})
          </h1>
        </div>

        {hasMounted && savedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="text-[14px] font-medium text-secondary underline underline-offset-4 hover:text-primary cursor-pointer"
          >
            Clear wishlist
          </button>
        )}
      </Container>

      <Section>
        {!hasMounted ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[420px] animate-pulse rounded-[24px] bg-surface"
              />
            ))}
          </div>
        ) : savedProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-5 rounded-[32px] bg-surface px-6 py-16 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-canvas text-primary">
              <Heart className="size-7" />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-[36px] leading-[1.1] text-primary md:text-[48px]">
                No saved <span className="italic">items yet</span>
              </h2>
              <p className="max-w-[420px] text-[16px] leading-[1.5] text-secondary">
                Tap the heart icon on any piece to save it here while you build
                your wardrobe.
              </p>
            </div>
            <Button href="/shop" variant="primary">
              Browse collection
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="flex flex-col gap-3.5 rounded-[24px] bg-surface p-3"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[312/340] w-full overflow-hidden rounded-[18px] bg-muted"
                >
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-col gap-1 px-1">
                  <div className="flex items-start justify-between gap-2 text-[17px] font-semibold text-primary">
                    <Link
                      href={`/products/${product.slug}`}
                      className="truncate hover:underline"
                    >
                      {product.name}
                    </Link>
                    <span>{formatCompactPrice(product.price)}</span>
                  </div>
                  <p className="text-[13px] text-secondary">
                    {product.variantSummary}
                  </p>
                </div>

                <div className="mt-auto flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    disabled={!product.inStock}
                    onClick={() => handleMoveToBag(product.id)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-inverse py-2.5 text-[13px] font-medium text-text-inverse transition-colors hover:bg-inverse/90 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <ShoppingBag className="size-4" />
                    <span>{product.inStock ? "Move to bag" : "Out of stock"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="flex size-10 items-center justify-center rounded-full border border-border text-secondary transition-colors hover:text-sale cursor-pointer"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
