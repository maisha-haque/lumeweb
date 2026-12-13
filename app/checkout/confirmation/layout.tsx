import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Order Confirmation — lumé.",
  description: "Simulated demo order confirmation receipt for lumé.",
};

export default function CheckoutConfirmationLayout({
  children,
}: LayoutProps<"/checkout/confirmation">) {
  return children;
}
