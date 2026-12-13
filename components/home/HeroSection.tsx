import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

const SOCIAL_PROOF_AVATARS = [
  { src: "/images/avatar-1.png", alt: "lumé customer" },
  { src: "/images/avatar-2.png", alt: "lumé customer" },
  { src: "/images/avatar-3.png", alt: "lumé customer" },
];

export function HeroSection() {
  return (
    <section className="pb-6 pt-2">
      <Container>
        <div className="flex flex-col gap-4 lg:flex-row">
          <div className="flex w-full shrink-0 flex-col justify-between gap-10 rounded-[32px] bg-surface p-8 md:p-12 lg:h-[680px] lg:w-[600px]">
            <div className="flex flex-col items-start gap-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-canvas py-1.5 pl-1.5 pr-3.5">
                <span className="rounded-full bg-accent px-2.5 py-1 text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-on-accent">
                  NEW
                </span>
                <span className="text-[13px] font-medium leading-[1.2] text-primary">
                  Spring / Summer ’26 Collection
                </span>
              </div>

              <h1 className="font-serif text-[54px] leading-none tracking-[-1.6px] text-primary sm:text-[72px] lg:text-[96px] lg:tracking-[-2.88px]">
                <span className="block">Quiet luxury,</span>
                <span className="block">
                  <span className="italic">everyday </span>
                  <span>wear.</span>
                </span>
              </h1>

              <p className="text-[16px] leading-[1.6] text-secondary md:text-[18px]">
                Thoughtfully made essentials in natural fabrics — designed to
                last, priced to live in. Free returns for 30 days.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Button href="/shop" variant="primary">
                  Shop the collection
                </Button>
                <Button
                  href="/shop?filter=new"
                  variant="outline"
                  showIcon={false}
                >
                  Explore lookbook
                </Button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center">
                {SOCIAL_PROOF_AVATARS.map((avatar, index) => (
                  <div
                    key={avatar.src}
                    className={`relative size-11 overflow-hidden rounded-full ${
                      index < SOCIAL_PROOF_AVATARS.length - 1 ? "-mr-3" : ""
                    }`}
                  >
                    <Image
                      src={avatar.src}
                      alt={avatar.alt}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="size-[14px] fill-primary text-primary"
                      />
                    ))}
                  </div>
                  <span className="text-[13px] font-medium leading-[1.2] text-primary">
                    4.9/5
                  </span>
                </div>
                <p className="text-[14px] leading-[1.5] text-secondary">
                  Loved by 20,000+ customers
                </p>
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] flex-1 overflow-hidden rounded-[32px] bg-muted lg:h-[680px]">
            <Image
              src="/images/hero.png"
              alt="lumé Spring / Summer '26 linen and leather essentials"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 700px"
              className="object-cover lg:!h-[127.94%] lg:!top-[-1.28%]"
            />

            <div className="absolute right-6 top-6 flex flex-col gap-0.5 rounded-[24px] bg-accent px-5 py-4 text-on-accent">
              <span className="font-serif text-[40px] leading-[1.1] tracking-[-0.48px] md:text-[48px]">
                -30%
              </span>
              <span className="text-[13px] font-medium leading-[1.2]">
                on linen essentials
              </span>
            </div>

            <Link
              href="/products/mara-leather-tote"
              className="absolute bottom-6 left-6 flex items-center gap-3.5 rounded-[24px] border border-white/60 bg-surface/80 p-2.5 backdrop-blur-[12px] transition-transform hover:scale-[1.02] dark:border-white/15"
            >
              <div className="relative size-16 shrink-0 overflow-hidden rounded-[16px] bg-muted">
                <Image
                  src="/images/tote.png"
                  alt="Mara Leather Tote"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-0.5 pr-1">
                <span className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-secondary">
                  Featured
                </span>
                <span className="text-[16px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary sm:text-[18px]">
                  Mara Leather Tote
                </span>
                <span className="text-[14px] leading-[1.5] text-primary">
                  $189.00
                </span>
              </div>

              <span
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-inverse text-text-inverse"
                aria-hidden="true"
              >
                <ArrowUpRight className="size-[18px]" />
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
