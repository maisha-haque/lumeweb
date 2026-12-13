import Image from "next/image";
import { Section, SectionHeader } from "@/components/layout/Section";
import type { Product } from "@/types/product";

interface ProductStoryBentoProps {
  product: Product;
}

export function ProductStoryBento({ product }: ProductStoryBentoProps) {
  const isMaraTote = product.slug === "mara-leather-tote";

  const lifestyleImage = isMaraTote
    ? "/images/tote-lifestyle.png"
    : product.images[0];
  const detailImage = isMaraTote
    ? "/images/tote-detail.png"
    : (product.images[1] ?? product.images[0]);

  const stats = isMaraTote
    ? [
        { value: "1.2kg", label: "Featherlight full-grain leather" },
        { value: '16"', label: "Fits your laptop & more" },
        { value: "∞", label: "Lifetime repair warranty" },
      ]
    : [
        {
          value: product.rating.toFixed(1),
          label: `Rated across ${product.reviewCount} reviews`,
        },
        {
          value: "30d",
          label: "Complimentary returns & exchanges",
        },
        {
          value: "2yr",
          label: `Crafted in ${product.material.toLowerCase()}`,
        },
      ];

  return (
    <Section id="story">
      <SectionHeader
        eyebrow="Designed for real life"
        title={
          isMaraTote ? (
            <>
              Made to be carried <span className="italic">everywhere</span>
            </>
          ) : (
            <>
              Crafted for <span className="italic">everyday living</span>
            </>
          )
        }
        className="mb-10"
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="relative h-[380px] overflow-hidden rounded-[32px] bg-muted lg:col-span-5 lg:h-[560px]">
          <Image
            src={lifestyleImage}
            alt={`${product.name} editorial view`}
            fill
            sizes="(max-width: 1024px) 100vw, 520px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <div className="relative h-[240px] w-full overflow-hidden rounded-[32px] bg-muted sm:h-[272px]">
            <Image
              src={detailImage}
              alt={`${product.name} material detail`}
              fill
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex h-[220px] flex-col justify-between rounded-[32px] bg-accent p-7 text-on-accent sm:h-[272px]">
              <p className="font-serif text-[52px] leading-[1.05] tracking-[-1.28px] md:text-[64px]">
                {stats[0].value}
              </p>
              <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px]">
                {stats[0].label}
              </p>
            </div>

            <div className="flex h-[220px] flex-col justify-between rounded-[32px] bg-inverse p-7 text-text-inverse sm:h-[272px]">
              <p className="font-serif text-[52px] leading-[1.05] tracking-[-1.28px] md:text-[64px]">
                {stats[1].value}
              </p>
              <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px]">
                {stats[1].label}
              </p>
            </div>

            <div className="flex h-[220px] flex-col justify-between rounded-[32px] bg-surface p-7 text-primary sm:h-[272px]">
              <p className="font-serif text-[52px] leading-[1.05] tracking-[-1.28px] md:text-[64px]">
                {stats[2].value}
              </p>
              <p className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px]">
                {stats[2].label}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
