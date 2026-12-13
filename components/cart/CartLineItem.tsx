"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/types/cart";

interface CartLineItemProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onSaveForLater: () => void;
  onRemove: () => void;
}

export function CartLineItem({
  item,
  onUpdateQuantity,
  onSaveForLater,
  onRemove,
}: CartLineItemProps) {
  const lineTotal = item.price * item.quantity;
  const lineOriginalTotal = item.originalPrice
    ? item.originalPrice * item.quantity
    : null;

  return (
    <article className="flex flex-col gap-5 rounded-[28px] bg-surface p-5 sm:flex-row sm:gap-6">
      <Link
        href={`/products/${item.slug}`}
        className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-[20px] bg-muted sm:h-[160px] sm:w-[128px]"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="128px"
          className="object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 py-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col items-start gap-1.5">
            <Link
              href={`/products/${item.slug}`}
              className="text-[20px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary hover:underline sm:text-[24px]"
            >
              {item.name}
            </Link>
            <p className="text-[14px] leading-[1.5] text-secondary">
              {item.productId === "prod-halo-headphones" ||
              item.size === "Wireless"
                ? `Color: ${item.color}  ·  Wireless`
                : `Color: ${item.color}  ·  Size: ${item.size}`}
            </p>
            {item.discountPercent && (
              <span className="rounded-full bg-sale px-2.5 py-1 text-[13px] font-medium leading-[1.2] text-on-sale">
                Sale −{item.discountPercent}%
              </span>
            )}
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="text-[20px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary sm:text-[24px]">
              {formatPrice(lineTotal)}
            </span>
            {lineOriginalTotal && (
              <span className="text-[14px] leading-[1.5] text-secondary line-through">
                {formatPrice(lineOriginalTotal)}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <QuantityStepper
            size="sm"
            value={item.quantity}
            min={1}
            max={20}
            onChange={onUpdateQuantity}
          />

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={onSaveForLater}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium leading-[1.2] text-secondary transition-colors hover:text-primary cursor-pointer"
            >
              <Heart className="size-4" />
              <span>Save for later</span>
            </button>

            <button
              type="button"
              onClick={onRemove}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium leading-[1.2] text-secondary transition-colors hover:text-sale cursor-pointer"
            >
              <Trash2 className="size-4" />
              <span>Remove</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
