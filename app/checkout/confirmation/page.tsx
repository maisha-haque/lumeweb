"use client";

import Image from "next/image";
import { CheckCircle2, PackageCheck } from "lucide-react";
import { CheckoutHeader } from "@/components/layout/CheckoutHeader";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { useOrderStore } from "@/store/useOrderStore";

export default function CheckoutConfirmationPage() {
  const lastOrder = useOrderStore((state) => state.lastOrder);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <CheckoutHeader />
      <main className="flex-1 py-12 md:py-16">
        <Container>
          {!lastOrder ? (
            <div className="mx-auto flex max-w-[600px] flex-col items-center gap-5 rounded-[32px] bg-surface px-8 py-14 text-center">
              <PackageCheck className="size-10 text-primary" />
              <h1 className="font-serif text-[40px] leading-[1.1] md:text-[52px]">
                No recent <span className="italic">demo order</span>
              </h1>
              <p className="text-[16px] leading-[1.5] text-secondary">
                Place a simulated order from your bag to preview the order
                confirmation receipt.
              </p>
              <Button href="/shop" variant="primary">
                Continue shopping
              </Button>
            </div>
          ) : (
            <div className="mx-auto flex max-w-[760px] flex-col gap-6 rounded-[32px] bg-surface p-7 md:p-10">
              <div className="flex flex-col items-start gap-4 border-b border-border pb-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-[13px] font-medium text-on-accent">
                  <CheckCircle2 className="size-4" />
                  <span>Demo Order Confirmed · No real payment charged</span>
                </span>

                <h1 className="font-serif text-[40px] leading-[1.05] tracking-[-1px] md:text-[56px]">
                  Thank you,{" "}
                  <span className="italic">
                    {lastOrder.customerName.split(" ")[0]}
                  </span>
                </h1>

                <p className="text-[16px] leading-[1.5] text-secondary">
                  Simulated order{" "}
                  <span className="font-semibold text-primary">
                    {lastOrder.orderNumber}
                  </span>{" "}
                  has been recorded for{" "}
                  <span className="text-primary">{lastOrder.email}</span>.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 rounded-[20px] bg-canvas p-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.96px] text-secondary">
                    Delivery address
                  </span>
                  <p className="text-[14px] leading-[1.5] text-primary">
                    {lastOrder.shippingAddress}
                  </p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.96px] text-secondary">
                    Shipping & Demo Method
                  </span>
                  <p className="text-[14px] leading-[1.5] text-primary capitalize">
                    {lastOrder.shippingMethod} delivery ·{" "}
                    {lastOrder.paymentMethod} (Demo)
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                {lastOrder.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.color}-${item.size}`}
                    className="flex items-center gap-4"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-[12px] bg-muted">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-0.5">
                      <p className="text-[15px] font-medium text-primary">
                        {item.name} × {item.quantity}
                      </p>
                      <p className="text-[14px] text-secondary">
                        {item.color} · {item.size}
                      </p>
                    </div>
                    <span className="text-[15px] font-medium text-primary">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2 border-t border-border pt-5 text-[15px]">
                <div className="flex justify-between text-secondary">
                  <span>Subtotal</span>
                  <span className="text-primary">
                    {formatPrice(lastOrder.subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-secondary">
                  <span>Shipping</span>
                  <span className="text-primary">
                    {lastOrder.shippingCost === 0
                      ? "Free"
                      : formatPrice(lastOrder.shippingCost)}
                  </span>
                </div>
                {lastOrder.giftWrapCost > 0 && (
                  <div className="flex justify-between text-secondary">
                    <span>Gift wrapping</span>
                    <span className="text-primary">
                      {formatPrice(lastOrder.giftWrapCost)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-secondary">
                  <span>Estimated tax</span>
                  <span className="text-primary">
                    {formatPrice(lastOrder.estimatedTax)}
                  </span>
                </div>
                {lastOrder.discountAmount > 0 && (
                  <div className="flex justify-between text-success">
                    <span>Discount ({lastOrder.promoCode})</span>
                    <span>−{formatPrice(lastOrder.discountAmount)}</span>
                  </div>
                )}
                <div className="flex items-end justify-between pt-2">
                  <span className="text-[18px] font-semibold text-primary">
                    Total
                  </span>
                  <span className="font-serif text-[40px] leading-none text-primary">
                    {formatPrice(lastOrder.total)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button href="/shop" variant="primary">
                  Continue shopping
                </Button>
                <Button href="/" variant="outline" showIcon={false}>
                  Back to home
                </Button>
              </div>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </div>
  );
}
