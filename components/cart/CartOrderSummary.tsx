"use client";

import Link from "next/link";
import { CheckCircle2, Lock, Tag } from "lucide-react";
import { useState, type FormEvent } from "react";
import { formatPrice } from "@/lib/format";
import type { OrderSummary, PromoCodeResult } from "@/types/cart";

interface CartOrderSummaryProps {
  summary: OrderSummary;
  promoCode: string | null;
  onApplyPromo: (code: string) => PromoCodeResult;
  onRemovePromo: () => void;
}

export function CartOrderSummary({
  summary,
  promoCode,
  onApplyPromo,
  onRemovePromo,
}: CartOrderSummaryProps) {
  const [codeInput, setCodeInput] = useState(promoCode ?? "");
  const [promoFeedback, setPromoFeedback] = useState<{
    message: string;
    valid: boolean;
  } | null>(null);
  const [demoNotice, setDemoNotice] = useState<string | null>(null);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (promoCode && codeInput.trim().toUpperCase() === promoCode) {
      onRemovePromo();
      setCodeInput("");
      setPromoFeedback(null);
      return;
    }
    const res = onApplyPromo(codeInput);
    setPromoFeedback({ message: res.message, valid: res.valid });
    if (res.valid && res.code) {
      setCodeInput(res.code);
    }
  };

  return (
    <aside className="flex w-full shrink-0 flex-col gap-5 rounded-[32px] bg-surface p-7 shadow-summary lg:w-[440px] lg:p-8">
      <h2 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
        Order summary
      </h2>

      <div className="flex flex-col gap-3.5">
        <div className="flex items-center justify-between text-[16px] leading-[1.5]">
          <span className="text-secondary">
            Subtotal ({summary.itemCount}{" "}
            {summary.itemCount === 1 ? "item" : "items"})
          </span>
          <span className="text-[15px] font-medium text-primary">
            {formatPrice(summary.subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between text-[16px] leading-[1.5]">
          <span className="text-secondary">Shipping</span>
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

        {promoCode && summary.discountAmount > 0 && (
          <div className="flex items-center justify-between text-[16px] leading-[1.5]">
            <span className="text-secondary">Discount ({promoCode})</span>
            <span className="text-[15px] font-medium text-success">
              −{formatPrice(summary.discountAmount)}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <form onSubmit={handlePromoSubmit} className="flex items-stretch gap-2">
          <div className="flex flex-1 items-center gap-2.5 rounded-[14px] bg-canvas pl-4 pr-3 py-3.5 focus-within:ring-2 focus-within:ring-primary/40">
            <Tag className="size-4 shrink-0 text-secondary" />
            <input
              type="text"
              value={promoCode ?? codeInput}
              onChange={(e) => {
                if (promoCode) {
                  onRemovePromo();
                  setPromoFeedback(null);
                }
                setCodeInput(e.target.value);
              }}
              placeholder="Promo code (try LUME15)"
              aria-label="Promo code"
              className="w-full min-w-0 bg-transparent text-[15px] font-medium text-primary placeholder:font-normal placeholder:text-secondary focus:outline-none focus-visible:outline-none"
            />
          </div>

          <button
            type="submit"
            title={promoCode ? "Click to remove applied promo code" : undefined}
            className="rounded-[14px] border-[1.5px] border-inverse px-5 text-[15px] font-medium leading-[1.2] text-primary transition-colors hover:bg-canvas cursor-pointer"
          >
            {promoCode ? "Applied ×" : "Apply"}
          </button>
        </form>

        {promoFeedback && (
          <p
            className={`text-[13px] ${
              promoFeedback.valid ? "text-success" : "text-sale"
            }`}
          >
            {promoFeedback.message}
          </p>
        )}
      </div>

      <div className="h-px w-full bg-border" />

      <div className="flex items-end justify-between">
        <div className="flex flex-col gap-0.5">
          <span className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
            Total
          </span>
          <span className="text-[14px] leading-[1.5] text-secondary">
            USD · incl. estimated tax
          </span>
        </div>
        <span className="font-serif text-[44px] leading-[1.1] tracking-[-0.48px] text-primary sm:text-[48px]">
          {formatPrice(summary.total)}
        </span>
      </div>

      <Link
        href="/checkout"
        className="flex w-full items-center justify-center gap-2.5 rounded-full bg-inverse py-5 text-[15px] font-medium leading-[1.2] text-text-inverse transition-colors hover:bg-inverse/90"
      >
        <Lock className="size-[18px]" />
        <span>Secure checkout</span>
      </Link>

      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() =>
            setDemoNotice("Demo express pay — proceed via Secure checkout.")
          }
          className="rounded-full bg-inverse py-3.5 text-[15px] font-medium leading-[1.2] text-text-inverse transition-opacity hover:opacity-90 cursor-pointer"
        >
          Apple Pay
        </button>
        <button
          type="button"
          onClick={() =>
            setDemoNotice("Demo express pay — proceed via Secure checkout.")
          }
          className="rounded-full bg-canvas py-3.5 text-[15px] font-medium leading-[1.2] text-primary transition-colors hover:bg-muted cursor-pointer"
        >
          G Pay
        </button>
        <button
          type="button"
          onClick={() =>
            setDemoNotice("Demo express pay — proceed via Secure checkout.")
          }
          className="rounded-full bg-canvas py-3.5 text-[15px] font-medium leading-[1.2] text-primary transition-colors hover:bg-muted cursor-pointer"
        >
          PayPal
        </button>
      </div>

      {demoNotice && (
        <p className="text-center text-[13px] text-secondary">{demoNotice}</p>
      )}

      <p className="text-[14px] leading-[1.5] text-secondary">
        or 4 interest-free payments of {formatPrice(summary.total / 4)}
      </p>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        {["SSL secure", "30-day returns", "2-year warranty"].map((label) => (
          <span
            key={label}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium leading-[1.2] text-secondary"
          >
            <CheckCircle2 className="size-3.5" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </aside>
  );
}
