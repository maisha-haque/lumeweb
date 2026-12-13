"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Heart,
  RotateCcw,
  Ruler,
  Share2,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";
import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import {
  getDefaultProductColor,
  getProductImageForColor,
} from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useEscapeDialog } from "@/lib/useEscapeDialog";
import { useHasMounted } from "@/lib/useHasMounted";
import { useCartStore } from "@/store/useCartStore";
import { useWishlistStore } from "@/store/useWishlistStore";
import type { Product } from "@/types/product";

interface ProductBuyBoxProps {
  product: Product;
  selectedColor?: string;
  onColorChange?: (color: string) => void;
}

export function ProductBuyBox({
  product,
  selectedColor: controlledColor,
  onColorChange,
}: ProductBuyBoxProps) {
  const router = useRouter();
  const hasMounted = useHasMounted();
  const addItem = useCartStore((state) => state.addItem);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const isWishlisted = useWishlistStore((state) =>
    state.productIds.includes(product.id)
  );

  const firstInStockSize =
    product.sizes.find((s) => s.inStock)?.label ??
    product.sizes[0]?.label ??
    "Standard";

  const [internalColor, setInternalColor] = useState(() =>
    getDefaultProductColor(product)
  );
  const selectedColor = controlledColor ?? internalColor;
  const handleSelectColor = (colorName: string) => {
    if (onColorChange) {
      onColorChange(colorName);
    } else {
      setInternalColor(colorName);
    }
  };
  const [selectedSize, setSelectedSize] = useState(firstInStockSize);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  useEscapeDialog(sizeGuideOpen, () => setSizeGuideOpen(false));

  const wishlisted = hasMounted && isWishlisted;
  const maxStock = product.stockCount && product.stockCount > 0 ? product.stockCount : 10;

  const currentSizeObj = product.sizes.find((s) => s.label === selectedSize);
  const canPurchase =
    product.inStock &&
    (currentSizeObj ? currentSizeObj.inStock : true) &&
    quantity >= 1;

  const savings =
    product.originalPrice && product.originalPrice > product.price
      ? product.originalPrice - product.price
      : 0;

  const nameWords = product.name.trim().split(" ");
  const lastWord = nameWords.length > 1 ? nameWords.pop() : "";
  const leadingWords = nameWords.join(" ");

  const validateAndBuildItem = () => {
    if (!product.inStock) {
      setErrorMsg("This product is currently out of stock.");
      return null;
    }
    if (currentSizeObj && !currentSizeObj.inStock) {
      setErrorMsg(`Size ${selectedSize} is currently unavailable.`);
      return null;
    }
    if (quantity < 1 || quantity > maxStock) {
      setErrorMsg(`Please select a quantity between 1 and ${maxStock}.`);
      return null;
    }
    setErrorMsg(null);
    return {
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      discountPercent: product.discountPercent,
      image: getProductImageForColor(product, selectedColor),
      color: selectedColor,
      size: selectedSize,
      quantity,
    };
  };

  const handleAddToBag = () => {
    const item = validateAndBuildItem();
    if (!item) return;

    addItem(item);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleExpressBuy = () => {
    const item = validateAndBuildItem();
    if (!item) return;

    addItem(item);
    router.push("/checkout");
  };

  const handleShare = async () => {
    try {
      if (typeof window !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setCopiedFeedback(true);
        setTimeout(() => setCopiedFeedback(false), 1800);
      }
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <>
      <div className="flex min-w-0 flex-1 flex-col gap-7">
        <a
          href="#reviews"
          className="inline-flex w-fit items-center gap-2.5 hover:opacity-80"
        >
          <div className="flex items-center gap-0.5" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="size-4 fill-primary text-primary"
              />
            ))}
          </div>
          <span className="text-[13px] font-medium leading-[1.2] text-primary underline underline-offset-4">
            {product.rating.toFixed(1)} · {product.reviewCount} reviews
          </span>
        </a>

        <div className="flex flex-col gap-3.5">
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-serif text-[44px] leading-[1.05] tracking-[-1.2px] text-primary sm:text-[60px]">
              {leadingWords}{" "}
              {lastWord && <span className="italic">{lastWord}</span>}
            </h1>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={handleShare}
                aria-label="Share product link"
                className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors hover:bg-muted cursor-pointer"
              >
                {copiedFeedback ? (
                  <Check className="size-5 text-success" />
                ) : (
                  <Share2 className="size-5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  wishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
                aria-pressed={wishlisted}
                className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-primary transition-colors hover:bg-muted cursor-pointer"
              >
                <Heart
                  className={`size-5 ${
                    wishlisted ? "fill-primary text-primary" : "text-primary"
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[28px] font-semibold leading-[1.3] tracking-[-0.28px] text-primary">
              {formatPrice(product.price)}
            </span>

            {product.originalPrice && (
              <span className="text-[18px] leading-[1.6] text-secondary line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}

            {savings > 0 && (
              <span className="rounded-full bg-accent px-2.5 py-[5px] text-[13px] font-medium leading-[1.2] text-on-accent">
                You save ${savings}
              </span>
            )}
          </div>

          <p className="text-[16px] leading-[1.6] text-secondary md:text-[18px]">
            {product.description}
          </p>
        </div>

        <div className="h-px w-full bg-border" />

        {product.colors.length > 0 && (
          <div className="flex flex-col gap-3.5">
            <p className="text-[15px] font-medium leading-[1.2]">
              <span className="text-secondary">Color: </span>
              <span className="text-primary">{selectedColor}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((color) => {
                const isSelected = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => handleSelectColor(color.name)}
                    aria-label={`Select color ${color.name}`}
                    aria-pressed={isSelected}
                    className={`size-12 rounded-full border transition-transform hover:scale-105 cursor-pointer ${
                      isSelected
                        ? "border-primary ring-2 ring-primary ring-offset-2 ring-offset-canvas"
                        : "border-border"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>
        )}

        {product.sizes.length > 0 && (
          <div className="flex flex-col gap-3.5">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-medium leading-[1.2]">
                <span className="text-secondary">Size: </span>
                <span className="text-primary">{selectedSize}</span>
              </p>

              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium leading-[1.2] text-primary underline underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                <Ruler className="size-4" />
                <span>Size guide</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {product.sizes.map((size) => {
                const isSelected = selectedSize === size.label;
                return (
                  <button
                    key={size.label}
                    type="button"
                    disabled={!size.inStock}
                    onClick={() => {
                      setSelectedSize(size.label);
                      setErrorMsg(null);
                    }}
                    className={`flex flex-col items-center justify-center gap-0.5 rounded-[16px] px-3 py-3.5 transition-colors ${
                      !size.inStock
                        ? "border border-border bg-surface opacity-45 cursor-not-allowed"
                        : isSelected
                          ? "bg-inverse text-text-inverse cursor-pointer"
                          : "border border-border bg-surface text-primary hover:bg-muted cursor-pointer"
                    }`}
                  >
                    <span className="text-[15px] font-medium leading-[1.2]">
                      {size.label}
                    </span>
                    {size.detail && (
                      <span
                        className={`text-[13px] leading-[1.4] ${
                          isSelected ? "text-text-inverse/70" : "text-secondary"
                        }`}
                      >
                        {size.detail}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {errorMsg && (
          <p className="text-[14px] font-medium text-sale" role="alert">
            {errorMsg}
          </p>
        )}

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <QuantityStepper
              value={quantity}
              min={1}
              max={maxStock}
              onChange={setQuantity}
              disabled={!canPurchase}
            />

            <button
              type="button"
              onClick={handleAddToBag}
              disabled={!canPurchase}
              className="flex min-w-[200px] flex-1 items-center justify-center gap-2.5 rounded-full bg-inverse px-6 py-[18px] text-[15px] font-medium leading-[1.2] text-text-inverse transition-colors hover:bg-inverse/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="size-5 text-accent" />
                  <span>Added to bag</span>
                </>
              ) : !product.inStock ? (
                <span>Out of stock</span>
              ) : (
                <>
                  <ShoppingBag className="size-5" />
                  <span>
                    Add to bag — {formatPrice(product.price * quantity)}
                  </span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={handleExpressBuy}
            disabled={!canPurchase}
            className="flex w-full items-center justify-center rounded-full bg-accent px-6 py-[18px] text-[15px] font-medium leading-[1.2] text-on-accent transition-colors hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            Buy now with Apple Pay
          </button>
        </div>

        <div className="flex items-center gap-2 text-[14px] leading-[1.5] text-secondary">
          <span
            className={`size-2 shrink-0 rounded-full ${
              product.inStock ? "bg-success" : "bg-sale"
            }`}
            aria-hidden="true"
          />
          <p>
            {product.inStock
              ? `In stock${
                  product.stockCount
                    ? ` — only ${product.stockCount} left in ${selectedColor}`
                    : ` in ${selectedColor}`
                }. Order in the next 4h 12m for delivery Friday.`
              : "Currently out of stock. Check back soon for restocks."}
          </p>
        </div>

        <div className="overflow-hidden rounded-[20px] bg-surface">
          <div className="flex items-center gap-4 px-5 py-[18px]">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-canvas text-primary">
              <Truck className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[15px] font-medium leading-[1.2] text-primary">
                Free delivery by Fri, Dec 11
              </p>
              <p className="text-[14px] leading-[1.5] text-secondary">
                On orders over $75 · Express available
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 border-t border-border px-5 py-[18px]">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-canvas text-primary">
              <RotateCcw className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="text-[15px] font-medium leading-[1.2] text-primary">
                Free 30-day returns
              </p>
              <p className="text-[14px] leading-[1.5] text-secondary">
                Easy drop-off or home pickup
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <Accordion title="Details & materials" defaultOpen>
            <ul className="flex flex-col gap-3">
              {product.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center gap-2.5 text-[16px] leading-[1.5] text-secondary"
                >
                  <Check className="size-4 shrink-0 text-primary" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </Accordion>

          <Accordion title="Shipping & returns">
            <p className="text-[15px] leading-[1.6] text-secondary">
              Complimentary carbon-neutral express shipping on orders over $75.
              Orders placed before 2pm local time dispatch the same business day.
              Returns and exchanges are free within 30 days of delivery.
            </p>
          </Accordion>

          <Accordion title="Care guide">
            <p className="text-[15px] leading-[1.6] text-secondary">
              Store in the included cotton dust bag away from direct sunlight
              and moisture. Wipe clean with a soft dry cloth and treat natural
              materials gently to preserve their finish over time.
            </p>
          </Accordion>
        </div>
      </div>

      <AnimatePresence>
        {sizeGuideOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-xs dark:bg-black/70"
            />
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label="Size guide"
              className="relative z-10 w-full max-w-[480px] rounded-[28px] bg-surface p-7 shadow-xl"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-serif text-[32px] leading-[1.1] text-primary">
                  Size guide
                </h2>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="flex size-10 items-center justify-center rounded-full bg-canvas text-primary cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>
              <p className="mb-4 text-[14px] leading-[1.5] text-secondary">
                Measurements for {product.name} ({product.category}).
              </p>
              <div className="divide-y divide-border rounded-[16px] border border-border bg-canvas px-4">
                {product.sizes.map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center justify-between py-3 text-[15px]"
                  >
                    <span className="font-medium text-primary">{s.label}</span>
                    <span className="text-secondary">
                      {s.detail ?? "True to size"}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
