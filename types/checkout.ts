import type { CartItem, ShippingMethod } from "./cart";

export type PaymentMethodTab = "card" | "klarna" | "paypal";

export interface CheckoutFormData {
  email: string;
  phone: string;
  country: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  city: string;
  state: string;
  zipCode: string;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethodTab;
  cardNumber?: string;
  expiryDate?: string;
  cvc?: string;
  nameOnCard?: string;
  billingSameAsDelivery: boolean;
}

export interface OrderConfirmation {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  email: string;
  shippingAddress: string;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethodTab;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  giftWrapCost: number;
  estimatedTax: number;
  discountAmount: number;
  promoCode: string | null;
  total: number;
}
