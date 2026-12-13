"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  Check,
  CreditCard,
  Info,
  Lock,
  Package,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { calculateOrderSummary, formatPrice } from "@/lib/format";
import { useHasMounted } from "@/lib/useHasMounted";
import { useCartStore } from "@/store/useCartStore";
import { useOrderStore } from "@/store/useOrderStore";
import type { PaymentMethodTab } from "@/types/checkout";
import { CheckoutSummary } from "./CheckoutSummary";

const checkoutSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number.")
    .max(25, "Phone number is too long."),
  country: z.string().trim().min(2, "Select a country or region."),
  firstName: z.string().trim().min(1, "First name is required."),
  lastName: z.string().trim().min(1, "Last name is required."),
  address: z.string().trim().min(3, "Street address is required."),
  apartment: z.string().trim().optional(),
  city: z.string().trim().min(2, "City is required."),
  state: z.string().trim().min(2, "State / region is required."),
  zipCode: z.string().trim().min(3, "ZIP / postal code is required."),
  shippingMethod: z.enum(["express", "standard"]),
  paymentMethod: z.enum(["card", "klarna", "paypal"]),
  demoCardLabel: z.string().trim().optional(),
  nameOnCard: z.string().trim().optional(),
  billingSameAsDelivery: z.boolean(),
});

type CheckoutSchemaValues = z.infer<typeof checkoutSchema>;

const DEMO_CARD_PRESETS = [
  "Simulated Test Card •••• 4242",
  "Simulated Test Card •••• 5555",
];

function createDemoOrderNumber(): string {
  return `LUME-${String(Date.now()).slice(-6)}`;
}

export function CheckoutClient() {
  const router = useRouter();
  const hasMounted = useHasMounted();

  const items = useCartStore((state) => state.items);
  const promoCode = useCartStore((state) => state.promoCode);
  const giftWrap = useCartStore((state) => state.giftWrap);
  const shippingMethod = useCartStore((state) => state.shippingMethod);
  const setShippingMethod = useCartStore((state) => state.setShippingMethod);
  const removePromoCode = useCartStore((state) => state.removePromoCode);
  const clearCart = useCartStore((state) => state.clearCart);
  const setLastOrder = useOrderStore((state) => state.setLastOrder);

  const [demoExpressNotice, setDemoExpressNotice] = useState<string | null>(
    null
  );

  const activeItems = useMemo(
    () => (hasMounted ? items : []),
    [hasMounted, items]
  );

  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutSchemaValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      phone: "",
      country: "",
      firstName: "",
      lastName: "",
      address: "",
      apartment: "",
      city: "",
      state: "",
      zipCode: "",
      shippingMethod: "express",
      paymentMethod: "card",
      demoCardLabel: DEMO_CARD_PRESETS[0],
      nameOnCard: "",
      billingSameAsDelivery: true,
    },
  });

  const currentShipping = useWatch({ control, name: "shippingMethod" });
  const currentPayment = useWatch({ control, name: "paymentMethod" });
  const billingSame = useWatch({ control, name: "billingSameAsDelivery" });

  const summary = useMemo(
    () =>
      calculateOrderSummary(
        activeItems,
        hasMounted ? promoCode : null,
        hasMounted ? giftWrap : false,
        currentShipping ?? shippingMethod
      ),
    [activeItems, hasMounted, promoCode, giftWrap, currentShipping, shippingMethod]
  );

  const onSubmit = (values: CheckoutSchemaValues) => {
    if (activeItems.length === 0) return;

    const orderNumber = createDemoOrderNumber();
    const addressParts = [
      values.address,
      values.apartment,
      `${values.city}, ${values.state} ${values.zipCode}`,
      values.country,
    ].filter(Boolean);

    setLastOrder({
      orderNumber,
      createdAt: new Date().toISOString(),
      customerName: `${values.firstName} ${values.lastName}`,
      email: values.email,
      shippingAddress: addressParts.join(", "),
      shippingMethod: values.shippingMethod,
      paymentMethod: values.paymentMethod,
      items: activeItems,
      subtotal: summary.subtotal,
      shippingCost: summary.shippingCost,
      giftWrapCost: summary.giftWrapCost,
      estimatedTax: summary.estimatedTax,
      discountAmount: summary.discountAmount,
      promoCode: promoCode,
      total: summary.total,
    });

    clearCart();
    router.push("/checkout/confirmation");
  };

  const handlePaymentTab = (tab: PaymentMethodTab) => {
    setValue("paymentMethod", tab);
    setDemoExpressNotice(null);
  };

  if (!hasMounted) {
    return (
      <Container className="py-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="h-[620px] animate-pulse rounded-[28px] bg-surface lg:col-span-7" />
          <div className="h-[520px] animate-pulse rounded-[32px] bg-muted lg:col-span-5" />
        </div>
      </Container>
    );
  }

  if (activeItems.length === 0) {
    return (
      <Container className="py-16">
        <div className="flex flex-col items-center justify-center gap-5 rounded-[32px] bg-surface px-6 py-16 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-canvas text-primary">
            <ShoppingBag className="size-7" />
          </div>
          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-[40px] leading-[1.1] text-primary md:text-[56px]">
              Your bag is <span className="italic">empty</span>
            </h1>
            <p className="max-w-[440px] text-[16px] leading-[1.5] text-secondary">
              Add items to your bag before proceeding to checkout.
            </p>
          </div>
          <Button href="/shop" variant="primary">
            Return to shop
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="pb-20 pt-10 md:pb-24 md:pt-12">
      <div className="flex flex-col items-start gap-10 lg:flex-row lg:gap-16">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="flex w-full flex-1 flex-col gap-6"
        >
          <h1 className="font-serif text-[40px] leading-[1.05] tracking-[-1.12px] text-primary md:text-[56px]">
            Almost there —{" "}
            <span className="italic">let’s get it to you.</span>
          </h1>

          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={() =>
                  setDemoExpressNotice(
                    "Simulated Apple Pay selected — review your details and click Place demo order below."
                  )
                }
                className="flex items-center justify-center rounded-[16px] bg-inverse py-[18px] text-[18px] font-semibold tracking-[-0.09px] text-text-inverse transition-opacity hover:opacity-90 cursor-pointer"
              >
                Apple Pay (Demo)
              </button>
              <button
                type="button"
                onClick={() =>
                  setDemoExpressNotice(
                    "Simulated Google Pay selected — review your details and click Place demo order below."
                  )
                }
                className="flex items-center justify-center rounded-[16px] border border-border bg-surface py-[18px] text-[18px] font-semibold tracking-[-0.09px] text-primary transition-colors hover:bg-muted cursor-pointer"
              >
                G Pay (Demo)
              </button>
              <button
                type="button"
                onClick={() => {
                  handlePaymentTab("paypal");
                  setDemoExpressNotice(
                    "Simulated PayPal selected — review your details and click Place demo order below."
                  );
                }}
                className="flex items-center justify-center rounded-[16px] bg-accent py-[18px] text-[18px] font-semibold tracking-[-0.09px] text-on-accent transition-opacity hover:opacity-90 cursor-pointer"
              >
                PayPal (Demo)
              </button>
            </div>

            {demoExpressNotice && (
              <p className="text-[13px] font-medium text-secondary">
                {demoExpressNotice}
              </p>
            )}

            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-border" />
              <span className="text-[13px] font-medium leading-[1.2] text-secondary">
                or complete demo checkout form
              </span>
              <div className="h-px flex-1 bg-border" />
            </div>
          </div>

          {/* Section 1: Contact */}
          <section className="flex flex-col gap-5 rounded-[28px] bg-surface p-6 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-inverse text-[13px] font-medium text-text-inverse">
                  1
                </span>
                <h2 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
                  Contact
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFocus("email")}
                className="text-[13px] font-medium leading-[1.2] text-primary underline underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-email"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  Email address
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  placeholder="Enter your email address"
                  {...register("email")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.email && (
                  <p className="text-[13px] text-sale">{errors.email.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-phone"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  {...register("phone")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.phone && (
                  <p className="text-[13px] text-sale">{errors.phone.message}</p>
                )}
              </div>
            </div>
          </section>

          {/* Section 2: Delivery address */}
          <section className="flex flex-col gap-5 rounded-[28px] bg-surface p-6 md:p-8">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex size-7 items-center justify-center rounded-full bg-inverse text-[13px] font-medium text-text-inverse">
                  2
                </span>
                <h2 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
                  Delivery address
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setFocus("firstName")}
                className="text-[13px] font-medium leading-[1.2] text-primary underline underline-offset-4 hover:opacity-75 cursor-pointer"
              >
                Edit
              </button>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="checkout-country"
                className="text-[13px] font-medium leading-[1.2] text-secondary"
              >
                Country / region
              </label>
              <input
                id="checkout-country"
                type="text"
                placeholder="Enter your country or region"
                {...register("country")}
                className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
              />
              {errors.country && (
                <p className="text-[13px] text-sale">{errors.country.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-first-name"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  First name
                </label>
                <input
                  id="checkout-first-name"
                  type="text"
                  placeholder="Enter your first name"
                  {...register("firstName")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.firstName && (
                  <p className="text-[13px] text-sale">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-last-name"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  Last name
                </label>
                <input
                  id="checkout-last-name"
                  type="text"
                  placeholder="Enter your last name"
                  {...register("lastName")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.lastName && (
                  <p className="text-[13px] text-sale">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="checkout-address"
                className="text-[13px] font-medium leading-[1.2] text-secondary"
              >
                Address
              </label>
              <input
                id="checkout-address"
                type="text"
                placeholder="Enter your street address"
                {...register("address")}
                className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
              />
              {errors.address && (
                <p className="text-[13px] text-sale">{errors.address.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="checkout-apartment"
                className="text-[13px] font-medium leading-[1.2] text-secondary"
              >
                Apartment, suite (optional)
              </label>
              <input
                id="checkout-apartment"
                type="text"
                placeholder="Apartment, suite, etc. (optional)"
                {...register("apartment")}
                className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-city"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  City
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  placeholder="Enter your city"
                  {...register("city")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.city && (
                  <p className="text-[13px] text-sale">{errors.city.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-state"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  State
                </label>
                <input
                  id="checkout-state"
                  type="text"
                  placeholder="Enter your state or region"
                  {...register("state")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.state && (
                  <p className="text-[13px] text-sale">{errors.state.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="checkout-zip"
                  className="text-[13px] font-medium leading-[1.2] text-secondary"
                >
                  ZIP code
                </label>
                <input
                  id="checkout-zip"
                  type="text"
                  placeholder="Enter your ZIP / postal code"
                  {...register("zipCode")}
                  className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                />
                {errors.zipCode && (
                  <p className="text-[13px] text-sale">
                    {errors.zipCode.message}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Section 3: Shipping method */}
          <section className="flex flex-col gap-4 rounded-[28px] bg-surface p-6 md:p-8">
            <div className="flex items-center gap-3 pb-1">
              <span className="flex size-7 items-center justify-center rounded-full bg-inverse text-[13px] font-medium text-text-inverse">
                3
              </span>
              <h2 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
                Shipping method
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setValue("shippingMethod", "express");
                setShippingMethod("express");
              }}
              className={`flex items-center gap-4 rounded-[18px] px-5 py-[18px] text-left transition-colors cursor-pointer ${
                currentShipping === "express"
                  ? "border-[1.5px] border-inverse bg-canvas"
                  : "border border-border bg-surface hover:bg-canvas/60"
              }`}
            >
              <span
                className={`size-[22px] shrink-0 rounded-full bg-surface ${
                  currentShipping === "express"
                    ? "border-[7px] border-inverse"
                    : "border-[1.5px] border-border"
                }`}
              />
              <Truck className="size-[22px] shrink-0 text-primary" />
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-medium leading-[1.2] text-primary">
                  Express delivery
                </span>
                <span className="text-[14px] leading-[1.5] text-secondary">
                  Arrives Fri, Dec 11 · tracked
                </span>
              </div>
              <span className="text-[15px] font-medium text-primary">
                {summary.freeShippingUnlocked ? "Free" : "$12.00"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setValue("shippingMethod", "standard");
                setShippingMethod("standard");
              }}
              className={`flex items-center gap-4 rounded-[18px] px-5 py-[18px] text-left transition-colors cursor-pointer ${
                currentShipping === "standard"
                  ? "border-[1.5px] border-inverse bg-canvas"
                  : "border border-border bg-surface hover:bg-canvas/60"
              }`}
            >
              <span
                className={`size-[22px] shrink-0 rounded-full bg-surface ${
                  currentShipping === "standard"
                    ? "border-[7px] border-inverse"
                    : "border-[1.5px] border-border"
                }`}
              />
              <Package className="size-[22px] shrink-0 text-primary" />
              <div className="flex flex-1 flex-col gap-0.5">
                <span className="text-[15px] font-medium leading-[1.2] text-primary">
                  Standard delivery
                </span>
                <span className="text-[14px] leading-[1.5] text-secondary">
                  3–5 business days · carbon neutral
                </span>
              </div>
              <span className="text-[15px] font-medium text-primary">
                {summary.freeShippingUnlocked ? "Free" : "$8.00"}
              </span>
            </button>
          </section>

          {/* Section 4: Simulated Demo Payment */}
          <section className="flex flex-col gap-5 rounded-[28px] bg-surface p-6 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-7 items-center justify-center rounded-full bg-inverse text-[13px] font-medium text-text-inverse">
                4
              </span>
              <h2 className="text-[24px] font-semibold leading-[1.3] tracking-[-0.24px] text-primary">
                Payment (Demo Simulation)
              </h2>
            </div>

            <div className="flex items-start gap-2.5 rounded-[14px] border border-border bg-canvas px-4 py-3 text-[13px] leading-[1.5] text-secondary">
              <Info className="mt-0.5 size-4 shrink-0 text-primary" />
              <p>
                Frontend demo only — no real card numbers, CVV codes, or live
                payments are collected or processed.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => handlePaymentTab("card")}
                className={`flex items-center justify-center gap-2 rounded-[14px] py-3.5 text-[15px] font-medium transition-colors cursor-pointer ${
                  currentPayment === "card"
                    ? "bg-inverse text-text-inverse"
                    : "bg-canvas text-primary hover:bg-muted"
                }`}
              >
                <CreditCard className="size-[18px]" />
                <span>Card (Demo)</span>
              </button>

              <button
                type="button"
                onClick={() => handlePaymentTab("klarna")}
                className={`flex items-center justify-center rounded-[14px] py-3.5 text-[15px] font-medium transition-colors cursor-pointer ${
                  currentPayment === "klarna"
                    ? "bg-inverse text-text-inverse"
                    : "bg-canvas text-primary hover:bg-muted"
                }`}
              >
                Klarna · Pay in 4
              </button>

              <button
                type="button"
                onClick={() => handlePaymentTab("paypal")}
                className={`flex items-center justify-center rounded-[14px] py-3.5 text-[15px] font-medium transition-colors cursor-pointer ${
                  currentPayment === "paypal"
                    ? "bg-inverse text-text-inverse"
                    : "bg-canvas text-primary hover:bg-muted"
                }`}
              >
                PayPal (Demo)
              </button>
            </div>

            {currentPayment === "card" && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="demo-card-preset"
                    className="text-[13px] font-medium leading-[1.2] text-secondary"
                  >
                    Simulated test card preset
                  </label>
                  <select
                    id="demo-card-preset"
                    {...register("demoCardLabel")}
                    className="rounded-[14px] border-[1.5px] border-inverse bg-surface px-[18px] py-4 text-[16px] text-primary focus:outline-none cursor-pointer"
                  >
                    {DEMO_CARD_PRESETS.map((preset) => (
                      <option key={preset} value={preset}>
                        {preset}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="demo-name-on-card"
                    className="text-[13px] font-medium leading-[1.2] text-secondary"
                  >
                    Display name on simulated receipt
                  </label>
                  <input
                    id="demo-name-on-card"
                    type="text"
                    placeholder="Enter the name on your card"
                    {...register("nameOnCard")}
                    className="rounded-[14px] bg-canvas px-[18px] py-4 text-[16px] text-primary placeholder:text-secondary focus:outline-2 focus:outline-inverse"
                  />
                </div>
              </div>
            )}

            {currentPayment === "klarna" && (
              <div className="rounded-[16px] bg-canvas p-4 text-[14px] leading-[1.6] text-secondary">
                Demo preview: 4 interest-free simulated installments of{" "}
                <span className="font-semibold text-primary">
                  {formatPrice(summary.total / 4)}
                </span>
                . No external Klarna account or credit check is used.
              </div>
            )}

            {currentPayment === "paypal" && (
              <div className="rounded-[16px] bg-canvas p-4 text-[14px] leading-[1.6] text-secondary">
                Demo preview: Clicking “Place demo order” creates a simulated
                order confirmation without redirecting to PayPal.
              </div>
            )}

            <label className="flex items-center gap-3 cursor-pointer">
              <button
                type="button"
                role="checkbox"
                aria-checked={billingSame}
                onClick={() => setValue("billingSameAsDelivery", !billingSame)}
                className={`flex size-[22px] shrink-0 items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                  billingSame
                    ? "bg-inverse text-text-inverse"
                    : "border border-border bg-surface"
                }`}
              >
                {billingSame && <Check className="size-3.5" />}
              </button>
              <span className="text-[16px] leading-[1.5] text-primary">
                Billing address same as delivery
              </span>
            </label>
          </section>

          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-inverse py-[22px] text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-text-inverse transition-colors hover:bg-inverse/90 disabled:opacity-50 cursor-pointer"
          >
            <Lock className="size-5" />
            <span>Place demo order — {formatPrice(summary.total)}</span>
          </button>

          <p className="text-center text-[14px] leading-[1.5] text-secondary">
            Demo checkout only. By placing this simulated order, no real payment
            is processed or stored.
          </p>
        </form>

        <CheckoutSummary
          items={activeItems}
          summary={summary}
          promoCode={promoCode}
          shippingMethod={currentShipping ?? shippingMethod}
          onRemovePromo={removePromoCode}
        />
      </div>
    </Container>
  );
}
