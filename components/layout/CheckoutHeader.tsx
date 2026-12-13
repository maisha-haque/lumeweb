import Link from "next/link";
import { Check, Lock } from "lucide-react";
import { Container } from "./Container";

const STEPS = [
  { label: "Bag", status: "done" as const },
  { label: "Information", status: "done" as const },
  { label: "Shipping", status: "done" as const },
  { label: "Payment", status: "active" as const, number: 4 },
  { label: "Review", status: "pending" as const, number: 5 },
];

export function CheckoutHeader() {
  return (
    <header className="w-full border-b border-border bg-canvas">
      <Container className="flex items-center justify-between gap-4 py-6">
        <Link
          href="/"
          className="font-serif text-[32px] leading-[1.1] tracking-[-0.4px] text-primary md:text-[40px]"
        >
          lumé.
        </Link>

        <nav
          aria-label="Checkout steps"
          className="hidden items-center gap-3 lg:flex"
        >
          {STEPS.map((step, index) => (
            <div key={step.label} className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {step.status === "done" ? (
                  <span className="flex size-7 items-center justify-center rounded-full bg-inverse text-text-inverse">
                    <Check className="size-3.5" />
                  </span>
                ) : step.status === "active" ? (
                  <span className="flex size-7 items-center justify-center rounded-full bg-accent text-[13px] font-medium text-on-accent">
                    {step.number}
                  </span>
                ) : (
                  <span className="flex size-7 items-center justify-center rounded-full border-[1.5px] border-border text-[13px] font-medium text-secondary">
                    {step.number}
                  </span>
                )}
                <span
                  className={`text-[15px] font-medium leading-[1.2] ${
                    step.status === "pending"
                      ? "text-secondary"
                      : "text-primary"
                  }`}
                >
                  {step.label}
                </span>
              </div>

              {index < STEPS.length - 1 && (
                <div
                  className={`h-[1.5px] w-7 ${
                    step.status === "done" ? "bg-inverse" : "bg-border"
                  }`}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2 text-[14px] font-medium leading-[1.2] text-primary sm:text-[15px]">
          <Lock className="size-[18px]" />
          <span>Secure demo checkout</span>
        </div>
      </Container>
    </header>
  );
}
