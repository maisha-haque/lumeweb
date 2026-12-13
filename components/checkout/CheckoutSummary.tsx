"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Tag } from "lucide-react";
import { formatPrice } from "@/lib/format";
import type { CartItem, OrderSummary, ShippingMethod } from "@/types/cart";

interface CheckoutSummaryProps {
  items: CartItem[];
  summary: OrderSummary;
  promoCode: string | null;
  shippingMethod: ShippingMethod;
  onRemovePromo: () => void;
}

export function CheckoutSummary({
  items,
  summary,
  promoCode,
  shippingMethod,
  onRemovePromo,
}: CheckoutSummaryProps) {
  return (
    <aside className="flex w-full shrink-0 flex-col gap-6 rounded-[32px] bg-muted p-7 lg:w-[480px] lg:p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
          Your order
        </h2>
        <Link
          href="/cart"
          className="text-[13px] font-medium leading-[1.2] text-primary underline underline-offset-4 hover:opacity-75"
        >
          Edit bag
        </Link>
      </div>

      <div className="flex flex-col gap-5">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.color}-${item.size}`}
            className="flex items-center gap-4"
          >
            <div className="relative h-[88px] w-[72px] shrink-0 rounded-[14px] bg-surface">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="72px"
                className="rounded-[14px] object-cover"
              />
              <span className="absolute -right-2 -top-2 flex size-[22px] items-center justify-center rounded-full bg-inverse text-[11px] font-medium leading-[1.2] text-text-inverse">
                {item.quantity}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="truncate text-[15px] font-medium leading-[1.2] text-primary">
                {item.name}
              </p>
              <p className="text-[14px] leading-[1.5] text-secondary">
                {item.productId === "prod-halo-headphones" ||
                item.size === "Wireless"
                  ? item.color
                  : `${item.color} · ${item.size}`}
              </p>
            </div>

            <span className="shrink-0 text-[15px] font-medium leading-[1.2] text-primary">
              {formatPrice(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="h-px w-full bg-border" />

      {promoCode && (
        <div className="flex items-center gap-2.5 rounded-[14px] bg-surface px-4 py-3.5">
          <Tag className="size-4 shrink-0 text-primary" />
          <p className="flex-1 text-[15px] font-medium leading-[1.2] text-primary">
            {promoCode} applied — 15% off
          </p>
          <button
            type="button"
            onClick={onRemovePromo}
            className="text-[13px] font-medium leading-[1.2] text-secondary underline underline-offset-4 hover:text-primary cursor-pointer"
          >
            Remove
          </button>
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-[16px] leading-[1.5]">
          <span className="text-secondary">Subtotal</span>
          <span className="text-[15px] font-medium text-primary">
            {formatPrice(summary.subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-[16px] leading-[1.5]">
          <span className="text-secondary">
            {shippingMethod === "express"
              ? "Express shipping"
              : "Standard shipping"}
          </span>
          <span
            className={`text-[15px] font-medium ${
              summary.shippingCost === 0 ? "text-success" : "text-primary"
            }`}
          >
            {summary.shippingCost === 0
              ? "Free"
              : formatPrice(summary.shippingCost)}
          </span>
        </div>

        {summary.giftWrapCost > 0 && (
          <div className="flex items-center justify-between text-[16px] leading-[1.5]">
            <span className="text-secondary">Gift wrapping</span>
            <span className="text-[15px] font-medium text-primary">
              {formatPrice(summary.giftWrapCost)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between text-[16px] leading-[1.5]">
          <span className="text-secondary">Estimated tax</span>
          <span className="text-[15px] font-medium text-primary">
            {formatPrice(summary.estimatedTax)}
          </span>
        </div>

        {summary.discountAmount > 0 && (
          <div className="flex items-center justify-between text-[16px] leading-[1.5]">
            <span className="text-secondary">Discount</span>
            <span className="text-[15px] font-medium text-success">
              −{formatPrice(summary.discountAmount)}
            </span>
          </div>
        )}
      </div>

      <div className="h-px w-full bg-border" />

      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
            Total
          </span>
          <span className="text-[14px] leading-[1.5] text-secondary">
            USD · incl. taxes
          </span>
        </div>
        <span className="font-serif text-[44px] leading-[1.1] tracking-[-0.48px] text-primary sm:text-[48px]">
          {formatPrice(summary.total)}
        </span>
      </div>

      <div className="flex items-center gap-3.5 rounded-[18px] bg-accent p-[18px] text-on-accent">
        <ShieldCheck className="size-6 shrink-0" aria-hidden="true" />
        <div className="flex flex-col gap-0.5">
          <p className="text-[15px] font-medium leading-[1.2]">lumé promise</p>
          <p className="text-[14px] leading-[1.5]">
            Free returns within 30 days & 2-year warranty
          </p>
        </div>
      </div>
    </aside>
  );
}
