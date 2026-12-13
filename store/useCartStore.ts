"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getProductById, getProductImageForColor } from "@/data/products";
import { validatePromoCode } from "@/lib/format";
import type { CartItem, PromoCodeResult, ShippingMethod } from "@/types/cart";

interface CartState {
  items: CartItem[];
  promoCode: string | null;
  giftWrap: boolean;
  shippingMethod: ShippingMethod;
  _hasHydrated: boolean;
  setHasHydrated: (hydrated: boolean) => void;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, color: string, size: string) => void;
  updateQuantity: (
    productId: string,
    color: string,
    size: string,
    quantity: number
  ) => void;
  applyPromoCode: (code: string) => PromoCodeResult;
  removePromoCode: () => void;
  toggleGiftWrap: (enabled?: boolean) => void;
  setShippingMethod: (method: ShippingMethod) => void;
  clearCart: () => void;
}

const isSameVariant = (
  a: Pick<CartItem, "productId" | "color" | "size">,
  productId: string,
  color: string,
  size: string
): boolean =>
  a.productId === productId && a.color === color && a.size === size;

const resolveVariantImage = (
  productId: string,
  color: string,
  fallback: string
): string => {
  const product = getProductById(productId);
  return product ? getProductImageForColor(product, color) : fallback;
};

const syncCartImages = (items: CartItem[]): CartItem[] =>
  items.map((item) => {
    const thumbnail = resolveVariantImage(
      item.productId,
      item.color,
      item.image
    );
    return thumbnail !== item.image ? { ...item, image: thumbnail } : item;
  });

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      promoCode: null,
      giftWrap: false,
      shippingMethod: "express",
      _hasHydrated: false,

      setHasHydrated: (hydrated) =>
        set((state) => ({
          _hasHydrated: hydrated,
          items: hydrated ? syncCartImages(state.items) : state.items,
        })),

      addItem: (newItem) =>
        set((state) => {
          const resolvedImage = resolveVariantImage(
            newItem.productId,
            newItem.color,
            newItem.image
          );
          const existingIndex = state.items.findIndex((item) =>
            isSameVariant(
              item,
              newItem.productId,
              newItem.color,
              newItem.size
            )
          );

          if (existingIndex > -1) {
            const updated = [...state.items];
            const current = updated[existingIndex];
            updated[existingIndex] = {
              ...current,
              image: resolvedImage,
              quantity: current.quantity + Math.max(1, newItem.quantity),
            };
            return { items: updated };
          }

          return {
            items: [
              ...state.items,
              {
                ...newItem,
                image: resolvedImage,
                quantity: Math.max(1, newItem.quantity),
              },
            ],
          };
        }),

      removeItem: (productId, color, size) =>
        set((state) => ({
          items: state.items.filter(
            (item) => !isSameVariant(item, productId, color, size)
          ),
        })),

      updateQuantity: (productId, color, size, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (item) => !isSameVariant(item, productId, color, size)
              ),
            };
          }

          return {
            items: state.items.map((item) =>
              isSameVariant(item, productId, color, size)
                ? { ...item, quantity }
                : item
            ),
          };
        }),

      applyPromoCode: (rawCode) => {
        const result = validatePromoCode(rawCode);
        if (result.valid && result.code) {
          set({ promoCode: result.code });
        }
        return result;
      },

      removePromoCode: () => set({ promoCode: null }),

      toggleGiftWrap: (enabled) =>
        set((state) => ({
          giftWrap: typeof enabled === "boolean" ? enabled : !state.giftWrap,
        })),

      setShippingMethod: (method) => set({ shippingMethod: method }),

      clearCart: () =>
        set({
          items: [],
          promoCode: null,
          giftWrap: false,
          shippingMethod: "express",
        }),
    }),
    {
      name: "lume-cart-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        promoCode: state.promoCode,
        giftWrap: state.giftWrap,
        shippingMethod: state.shippingMethod,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
