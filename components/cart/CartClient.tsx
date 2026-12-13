"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, Gift, ShoppingBag, Truck } from "lucide-react";
import { useMemo, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ProductGrid } from "@/components/ui/ProductGrid";
import { Switch } from "@/components/ui/Switch";
import { getAllProducts } from "@/data/products";
import {
  calculateOrderSummary,
  formatPrice,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/format";
import { useHasMounted } from "@/lib/useHasMounted";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import { CartLineItem } from "./CartLineItem";
import { CartOrderSummary } from "./CartOrderSummary";

export function CartClient() {
  const hasMounted = useHasMounted();

  const items = useCartStore((state) => state.items);
  const promoCode = useCartStore((state) => state.promoCode);
  const giftWrap = useCartStore((state) => state.giftWrap);
  const shippingMethod = useCartStore((state) => state.shippingMethod);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const applyPromoCode = useCartStore((state) => state.applyPromoCode);
  const removePromoCode = useCartStore((state) => state.removePromoCode);
  const toggleGiftWrap = useCartStore((state) => state.toggleGiftWrap);

  const wishlistIds = useWishlistStore((state) => state.productIds);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  const activeItems = useMemo(
    () => (hasMounted ? items : []),
    [hasMounted, items]
  );
  const activePromo = hasMounted ? promoCode : null;
  const activeGiftWrap = hasMounted ? giftWrap : false;

  const summary = useMemo(
    () =>
      calculateOrderSummary(
        activeItems,
        activePromo,
        activeGiftWrap,
        shippingMethod
      ),
    [activeItems, activePromo, activeGiftWrap, shippingMethod]
  );

  const recommendedProducts = useMemo(() => {
    const cartIds = new Set(activeItems.map((i) => i.productId));
    const all = getAllProducts();
    const notInCart = all.filter((p) => !cartIds.has(p.id));
    return (notInCart.length >= 4 ? notInCart : all).slice(0, 4);
  }, [activeItems]);

  const progressPercent = Math.min(
    100,
    (summary.subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

  const handleSaveForLater = (
    productId: string,
    productName: string,
    color: string,
    size: string
  ) => {
    if (!wishlistIds.includes(productId)) {
      toggleWishlist(productId);
    }
    removeItem(productId, color, size);
    setSavedNotice(`Saved ${productName} to your wishlist.`);
    setTimeout(() => setSavedNotice(null), 3500);
  };

  return (
    <div className="flex flex-col">
      <Container className="flex flex-col justify-between gap-6 pb-10 pt-6 lg:flex-row lg:items-end">
        <div className="flex flex-col items-start gap-3">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-[13px] font-medium leading-[1.2] text-primary hover:underline"
          >
            <ArrowLeft className="size-4" />
            <span>Continue shopping</span>
          </Link>

          <h1 className="font-serif text-[48px] leading-[1.05] tracking-[-1.2px] text-primary md:text-[72px] md:tracking-[-1.44px]">
            Your bag{" "}
            <span className="italic">({hasMounted ? summary.itemCount : 0})</span>
          </h1>
        </div>

        <div className="flex w-full flex-col gap-3 rounded-[20px] bg-surface px-6 py-5 lg:w-[460px]">
          <div className="flex items-center gap-2.5">
            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent"
              aria-hidden="true"
            >
              <Truck className="size-4" />
            </span>
            <p className="text-[15px] font-medium leading-[1.2] text-primary">
              {summary.freeShippingUnlocked
                ? "You’ve unlocked free express shipping!"
                : `Add ${formatPrice(summary.amountToFreeShipping)} more for free express shipping`}
            </p>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-[4px] bg-muted">
            <div
              className="h-full rounded-[4px] bg-accent transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </Container>

      <Section>
        {savedNotice && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center gap-2.5 rounded-[18px] border border-border bg-surface px-5 py-3.5 text-[14px] font-medium text-primary"
          >
            <CheckCircle2 className="size-4 shrink-0 text-success" />
            <span>{savedNotice}</span>
          </div>
        )}

        {!hasMounted ? (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="h-[220px] animate-pulse rounded-[28px] bg-surface lg:col-span-8" />
            <div className="h-[420px] animate-pulse rounded-[32px] bg-surface lg:col-span-4" />
          </div>
        ) : activeItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-5 rounded-[32px] bg-surface px-6 py-16 text-center">
            <div className="flex size-16 items-center justify-center rounded-full bg-canvas text-primary">
              <ShoppingBag className="size-7" />
            </div>
            <div className="flex flex-col gap-2">
              <h2 className="font-serif text-[36px] leading-[1.1] text-primary md:text-[48px]">
                Your bag is <span className="italic">empty</span>
              </h2>
              <p className="max-w-[420px] text-[16px] leading-[1.5] text-secondary">
                Explore considered essentials in natural linen, full-grain
                leather, and stoneware. Free shipping on orders over $75.
              </p>
            </div>
            <Button href="/shop" variant="primary">
              Explore the collection
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-start gap-8 lg:flex-row">
            <div className="flex w-full flex-1 flex-col gap-4">
              {activeItems.map((item) => (
                <CartLineItem
                  key={`${item.productId}-${item.color}-${item.size}`}
                  item={item}
                  onUpdateQuantity={(qty) =>
                    updateQuantity(item.productId, item.color, item.size, qty)
                  }
                  onSaveForLater={() =>
                    handleSaveForLater(
                      item.productId,
                      item.name,
                      item.color,
                      item.size
                    )
                  }
                  onRemove={() =>
                    removeItem(item.productId, item.color, item.size)
                  }
                />
              ))}

              <div className="flex items-center gap-4 rounded-[24px] border border-dashed border-border px-6 py-5">
                <Gift
                  className="size-6 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div className="flex flex-1 flex-col gap-0.5">
                  <label
                    htmlFor="gift-wrap-switch"
                    className="text-[15px] font-medium leading-[1.2] text-primary cursor-pointer"
                  >
                    Add gift wrapping + handwritten note
                  </label>
                  <p className="text-[14px] leading-[1.5] text-secondary">
                    Recycled paper, linen ribbon · $6.00
                  </p>
                </div>
                <Switch
                  id="gift-wrap-switch"
                  checked={activeGiftWrap}
                  onChange={toggleGiftWrap}
                  ariaLabel="Add gift wrapping"
                />
              </div>
            </div>

            <CartOrderSummary
              summary={summary}
              promoCode={activePromo}
              onApplyPromo={applyPromoCode}
              onRemovePromo={removePromoCode}
            />
          </div>
        )}
      </Section>

      <Section>
        <SectionHeader
          title={
            <>
              Complete <span className="italic">the look</span>
            </>
          }
          action={
            <Button href="/shop" variant="outline">
              View all
            </Button>
          }
          className="mb-10"
        />
        <ProductGrid
          products={recommendedProducts}
          columns={4}
          showQuickAdd
        />
      </Section>
    </div>
  );
}
