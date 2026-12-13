export type ShippingMethod = "express" | "standard";

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  image: string;
  color: string;
  size: string;
  quantity: number;
}

export interface PromoCodeResult {
  valid: boolean;
  code: string | null;
  discountPercent: number;
  message: string;
}

export interface OrderSummary {
  subtotal: number;
  shippingCost: number;
  giftWrapCost: number;
  estimatedTax: number;
  discountAmount: number;
  total: number;
  itemCount: number;
  freeShippingThreshold: number;
  freeShippingUnlocked: boolean;
  amountToFreeShipping: number;
}
