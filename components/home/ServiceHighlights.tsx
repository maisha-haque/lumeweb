import { MessageCircle, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { Section } from "@/components/layout/Section";

const HIGHLIGHTS = [
  {
    title: "Free & fast shipping",
    description:
      "Complimentary delivery on orders over $75, 2–4 business days.",
    Icon: Truck,
  },
  {
    title: "30-day easy returns",
    description:
      "Changed your mind? Send it back free — no questions asked.",
    Icon: RotateCcw,
  },
  {
    title: "Secure checkout",
    description:
      "Apple Pay, Google Pay, cards & pay-in-4 — fully encrypted.",
    Icon: ShieldCheck,
  },
  {
    title: "Real human support",
    description: "Chat with our stylists 7 days a week, 8am–10pm.",
    Icon: MessageCircle,
  },
];

export function ServiceHighlights() {
  return (
    <Section id="service-highlights">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map(({ title, description, Icon }) => (
          <div
            key={title}
            className="flex flex-col items-start gap-5 rounded-[24px] bg-surface p-7"
          >
            <div
              className="flex size-[52px] items-center justify-center rounded-[16px] bg-accent text-on-accent"
              aria-hidden="true"
            >
              <Icon className="size-6" />
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
                {title}
              </h3>
              <p className="text-[14px] leading-[1.5] text-secondary">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
