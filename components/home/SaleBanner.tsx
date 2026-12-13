"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";

const INITIAL_SECONDS = 2 * 86400 + 14 * 3600 + 36 * 60 + 9;

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function SaleBanner() {
  const [remainingSeconds, setRemainingSeconds] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const days = Math.floor(remainingSeconds / 86400);
  const hours = Math.floor((remainingSeconds % 86400) / 3600);
  const mins = Math.floor((remainingSeconds % 3600) / 60);
  const secs = remainingSeconds % 60;

  const countdownUnits = [
    { value: pad(days), label: "Days" },
    { value: pad(hours), label: "Hours" },
    { value: pad(mins), label: "Mins" },
    { value: pad(secs), label: "Secs" },
  ];

  return (
    <Section>
      <div className="grid grid-cols-1 overflow-hidden rounded-[32px] bg-panel text-on-panel dark:border dark:border-border lg:grid-cols-12">
        <div className="flex flex-col items-start gap-7 p-8 md:p-16 lg:col-span-6">
          <div className="flex items-center gap-2">
            <span
              className="size-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            <span className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-accent">
              Limited time offer
            </span>
          </div>

          <h2 className="font-serif text-[44px] leading-[1.05] tracking-[-1.1px] md:text-[72px] md:tracking-[-1.44px]">
            <span className="block">Summer Sale —</span>
            <span className="block italic">up to 40% off</span>
          </h2>

          <p className="max-w-[500px] text-[16px] leading-[1.6] text-on-panel/70 md:text-[18px]">
            Our biggest markdowns of the season on accessories, bags and linen
            essentials. While stocks last.
          </p>

          <div
            className="flex flex-wrap items-center gap-2.5"
            aria-label="Sale countdown timer"
          >
            {countdownUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex size-[74px] flex-col items-center justify-center gap-0.5 rounded-[20px] border border-white/12 bg-white/8 sm:size-[84px]"
              >
                <span className="font-serif text-[32px] leading-[1.1] tracking-[-0.36px] sm:text-[36px]">
                  {unit.value}
                </span>
                <span className="text-[13px] font-medium leading-[1.2] text-on-panel/60">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <Button href="/shop?filter=sale" variant="accent">
            Shop the sale
          </Button>
        </div>

        <div className="relative min-h-[320px] lg:col-span-6 lg:min-h-full">
          <Image
            src="/images/accessories.png"
            alt="lumé Summer Sale accessories"
            fill
            sizes="(max-width: 1024px) 100vw, 680px"
            className="object-cover"
          />
        </div>
      </div>
    </Section>
  );
}
