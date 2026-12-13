import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import {
  getBentoCategories,
  getNewArrivalsCount,
} from "@/data/categories";

export function CategoryBento() {
  const categories = getBentoCategories();
  const apparel = categories[0];
  const accessories = categories[1];
  const homeLiving = categories[2];
  const newArrivalsCount = getNewArrivalsCount();

  return (
    <Section className="pt-14 pb-12 md:pt-24">
      <SectionHeader
        eyebrow="Browse"
        title={
          <>
            Shop by <span className="italic">category</span>
          </>
        }
        action={
          <Button href="/shop" variant="outline">
            View all categories
          </Button>
        }
        className="mb-10"
      />

      <div className="flex flex-col gap-4 lg:flex-row">
        <Link
          href={apparel.href}
          className="group relative h-[420px] w-full overflow-hidden rounded-[28px] bg-muted lg:h-[600px] lg:w-[32%] lg:max-w-[420px] lg:shrink-0 xl:w-[420px]"
        >
          <Image
            src={apparel.image}
            alt={apparel.label}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-6 rounded-full bg-surface/80 py-1.5 pl-5 pr-1.5 backdrop-blur-[10px] dark:border dark:border-white/12">
            <div className="flex flex-col">
              <span className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
                {apparel.label}
              </span>
              <span className="text-[14px] leading-[1.5] text-secondary">
                {apparel.count} {apparel.count === 1 ? "product" : "products"}
              </span>
            </div>
            <span
              className="flex size-11 items-center justify-center rounded-full bg-inverse text-text-inverse"
              aria-hidden="true"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </Link>

        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <Link
            href={accessories.href}
            className="group relative h-[280px] overflow-hidden rounded-[28px] bg-muted lg:h-[320px]"
          >
            <Image
              src={accessories.image}
              alt={accessories.label}
              fill
              sizes="(max-width: 1024px) 100vw, 420px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-6 rounded-full bg-surface/80 py-1.5 pl-5 pr-1.5 backdrop-blur-[10px] dark:border dark:border-white/12">
              <div className="flex flex-col">
                <span className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
                  {accessories.label}
                </span>
                <span className="text-[14px] leading-[1.5] text-secondary">
                  {accessories.count}{" "}
                  {accessories.count === 1 ? "product" : "products"}
                </span>
              </div>
              <span
                className="flex size-11 items-center justify-center rounded-full bg-inverse text-text-inverse"
                aria-hidden="true"
              >
                <ArrowUpRight className="size-5" />
              </span>
            </div>
          </Link>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href="/shop?filter=new"
              className="group flex h-[240px] flex-col justify-between rounded-[28px] bg-accent p-7 text-on-accent transition-transform hover:-translate-y-0.5 lg:h-[264px]"
            >
              <div className="flex flex-col gap-2.5">
                <span className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px]">
                  Just landed
                </span>
                <p className="font-serif text-[40px] leading-[1.1] tracking-[-0.44px] xl:text-[44px]">
                  New
                  <br />
                  arrivals
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium leading-[1.2]">
                  {newArrivalsCount} new styles
                </span>
                <span
                  className="flex size-11 items-center justify-center rounded-full bg-inverse text-text-inverse transition-transform group-hover:scale-105"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>

            <Link
              href="/shop"
              className="group flex h-[240px] flex-col justify-between rounded-[28px] bg-inverse p-7 text-text-inverse transition-transform hover:-translate-y-0.5 lg:h-[264px]"
            >
              <div className="flex flex-col gap-2.5">
                <span className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px]">
                  The perfect gift
                </span>
                <p className="font-serif text-[40px] leading-[1.1] tracking-[-0.44px] xl:text-[44px]">
                  Gift
                  <br />
                  cards
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[15px] font-medium leading-[1.2]">
                  From $25
                </span>
                <span
                  className="flex size-11 items-center justify-center rounded-full bg-accent text-on-accent transition-transform group-hover:scale-105"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </Link>
          </div>
        </div>

        <Link
          href={homeLiving.href}
          className="group relative h-[420px] w-full overflow-hidden rounded-[28px] bg-muted lg:h-[600px] lg:w-[32%] lg:max-w-[420px] lg:shrink-0 xl:w-[420px]"
        >
          <Image
            src={homeLiving.image}
            alt={homeLiving.label}
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute bottom-5 left-5 flex items-center gap-6 rounded-full bg-surface/80 py-1.5 pl-5 pr-1.5 backdrop-blur-[10px] dark:border dark:border-white/12">
            <div className="flex flex-col">
              <span className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
                {homeLiving.label}
              </span>
              <span className="text-[14px] leading-[1.5] text-secondary">
                {homeLiving.count}{" "}
                {homeLiving.count === 1 ? "product" : "products"}
              </span>
            </div>
            <span
              className="flex size-11 items-center justify-center rounded-full bg-inverse text-text-inverse"
              aria-hidden="true"
            >
              <ArrowUpRight className="size-5" />
            </span>
          </div>
        </Link>
      </div>
    </Section>
  );
}
