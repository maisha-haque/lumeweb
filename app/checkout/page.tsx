import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout/CheckoutClient";
import { CheckoutHeader } from "@/components/layout/CheckoutHeader";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Checkout — lumé.",
  description:
    "Complete your simulated demo order with lumé Express or Standard delivery.",
};

export default function CheckoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <CheckoutHeader />
      <main className="flex-1">
        <CheckoutClient />
      </main>
      <footer className="border-t border-border bg-canvas">
        <Container className="flex flex-col items-start justify-between gap-3 py-7 text-[14px] leading-[1.5] text-secondary sm:flex-row sm:items-center">
          <p>© 2026 lumé Studio</p>
          <p className="whitespace-pre-wrap">
            Refund policy{"   "}·{"   "}Shipping{"   "}·{"   "}Privacy{"   "}·
            {"   "}Terms{"   "}·{"   "}Contact
          </p>
        </Container>
      </footer>
    </div>
  );
}
