import type {
  CartItem,
  OrderSummary,
  PromoCodeResult,
  ShippingMethod,
} from "@/types/cart";

export const FREE_SHIPPING_THRESHOLD = 75;
export const GIFT_WRAP_PRICE = 6;
export const TAX_RATE = 0.08;

const PROMO_CODES: Record<string, number> = {
  LUME15: 15,
};

export function formatPrice(amount: number, decimals = 2): string {
  return `$${amount.toFixed(decimals)}`;
}

export function formatCompactPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function validatePromoCode(rawCode: string): PromoCodeResult {
  const normalized = rawCode.trim().toUpperCase();
  if (!normalized) {
    return {
      valid: false,
      code: null,
      discountPercent: 0,
      message: "Enter a promo code.",
    };
  }

  const discountPercent = PROMO_CODES[normalized];
  if (!discountPercent) {
    return {
      valid: false,
      code: null,
      discountPercent: 0,
      message: "Invalid promo code. Try LUME15 for 15% off.",
    };
  }

  return {
    valid: true,
    code: normalized,
    discountPercent,
    message: `${normalized} applied — ${discountPercent}% off`,
  };
}

export function calculateOrderSummary(
  items: CartItem[],
  promoCode: string | null,
  giftWrap: boolean,
  shippingMethod: ShippingMethod = "express"
): OrderSummary {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)
  );

  const freeShippingUnlocked = subtotal >= FREE_SHIPPING_THRESHOLD;
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const shippingCost =
    items.length === 0 || freeShippingUnlocked
      ? 0
      : shippingMethod === "express"
        ? 12
        : 8;

  const giftWrapCost = items.length > 0 && giftWrap ? GIFT_WRAP_PRICE : 0;
  const estimatedTax = Number((subtotal * TAX_RATE).toFixed(2));

  const discountPercent = promoCode ? (PROMO_CODES[promoCode] ?? 0) : 0;
  const discountAmount = Number(
    ((subtotal * discountPercent) / 100).toFixed(2)
  );

  const total = Math.max(
    0,
    Number(
      (
        subtotal +
        shippingCost +
        giftWrapCost +
        estimatedTax -
        discountAmount
      ).toFixed(2)
    )
  );

  return {
    subtotal,
    shippingCost,
    giftWrapCost,
    estimatedTax,
    discountAmount,
    total,
    itemCount,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    freeShippingUnlocked,
    amountToFreeShipping,
  };
}
