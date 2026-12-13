"use client";

import { create } from "zustand";
import type { OrderConfirmation } from "@/types/checkout";

interface OrderState {
  lastOrder: OrderConfirmation | null;
  setLastOrder: (order: OrderConfirmation) => void;
  clearLastOrder: () => void;
}

export const useOrderStore = create<OrderState>()((set) => ({
  lastOrder: null,
  setLastOrder: (order) => set({ lastOrder: order }),
  clearLastOrder: () => set({ lastOrder: null }),
}));
