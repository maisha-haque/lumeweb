import Image from "next/image";
import { Container } from "@/components/layout/Container";

const VALUE_ITEMS = [
  "Free shipping over $75",
  "30-day easy returns",
  "Carbon-neutral delivery",
  "Ethically made",
  "Pay in 4 interest-free",
];

export function ValueMarquee() {
  return (
    <div className="w-full overflow-hidden bg-accent py-[22px] text-on-accent">
      <Container className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 lg:flex-nowrap lg:gap-x-5 xl:gap-x-7">
        {VALUE_ITEMS.map((item, index) => (
          <div
            key={item}
            className="flex shrink-0 items-center gap-5 xl:gap-7"
          >
            <p className="text-[15px] font-semibold leading-[1.3] tracking-[-0.2px] whitespace-nowrap lg:text-[17px] xl:text-[19px]">
              {item}
            </p>
            {index < VALUE_ITEMS.length - 1 && (
              <Image
                src="/icons/marquee-sparkle.svg"
                alt=""
                width={18}
                height={18}
                className="hidden shrink-0 sm:block"
              />
            )}
          </div>
        ))}
      </Container>
    </div>
  );
}
