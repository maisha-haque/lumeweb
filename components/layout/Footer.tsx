"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Container } from "./Container";

const SHOP_LINKS = [
  { label: "New arrivals", href: "/shop?filter=new" },
  { label: "Apparel", href: "/shop?category=Apparel" },
  { label: "Accessories", href: "/shop?category=Accessories" },
  { label: "Home & Living", href: "/shop?category=Home+%26+Living" },
  { label: "Gift cards", href: "/shop" },
  { label: "Sale", href: "/shop?filter=sale" },
];

const HELP_LINKS = [
  { label: "Order tracking", href: "/shop" },
  { label: "Shipping & delivery", href: "/#service-highlights" },
  { label: "Returns & exchanges", href: "/#service-highlights" },
  { label: "Size guide", href: "/shop" },
  { label: "FAQ", href: "/#service-highlights" },
];

const COMPANY_LINKS = [
  { label: "About lumé", href: "/" },
  { label: "Sustainability", href: "/" },
  { label: "Journal", href: "/products/isla-linen-shirt#story" },
  { label: "Careers", href: "/" },
  { label: "Contact", href: "/" },
];

const PAYMENT_METHODS = [
  "VISA",
  "Mastercard",
  "Amex",
  "Apple Pay",
  "G Pay",
  "PayPal",
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setIsError(true);
      setStatusMessage("Please enter a valid email address.");
      return;
    }

    setIsError(false);
    setStatusMessage("Welcome to the lumé club — use LUME15 for 15% off.");
    setEmail("");
  };

  return (
    <footer
      id="footer"
      className="mt-auto w-full overflow-hidden rounded-t-[32px] bg-panel pt-16 text-on-panel dark:border-t dark:border-border md:rounded-t-[40px] md:pt-20"
    >
      <Container className="flex flex-col gap-12 md:gap-14">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-4">
            <h2 className="font-serif text-[44px] leading-[1.05] tracking-[-1.1px] md:text-[72px] md:tracking-[-1.44px]">
              <span className="block">Join the lumé club,</span>
              <span className="block italic">get 15% off.</span>
            </h2>
            <p className="max-w-[540px] text-[16px] leading-[1.6] text-on-panel/65 md:text-[18px]">
              Early access to drops, members-only sales and styling notes. No
              spam, ever.
            </p>
          </div>

          <div className="flex w-full max-w-[520px] flex-col gap-3">
            <form
              onSubmit={handleSubscribe}
              className="flex h-16 w-full items-center justify-between gap-2 rounded-full border border-white/16 bg-white/8 pl-6 pr-2 transition-colors focus-within:border-white/45 md:pl-7"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for newsletter"
                className="w-full min-w-0 bg-transparent text-[15px] text-on-panel placeholder:text-on-panel/55 focus:outline-none focus-visible:outline-none md:text-[16px]"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-3 rounded-full bg-accent py-2 pl-5 pr-2 text-[15px] font-medium leading-[1.2] text-on-accent transition-colors hover:bg-accent/90 cursor-pointer md:gap-[14px] md:pl-6"
              >
                <span>Subscribe</span>
                <span
                  className="flex size-9 items-center justify-center rounded-full bg-panel text-on-panel"
                  aria-hidden="true"
                >
                  <Image
                    src="/icons/button-arrow-light.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                </span>
              </button>
            </form>

            {statusMessage ? (
              <p
                className={`text-[14px] leading-[1.5] ${
                  isError ? "text-sale" : "text-accent"
                }`}
              >
                {statusMessage}
              </p>
            ) : (
              <p className="text-[14px] leading-[1.5] text-on-panel/45">
                By subscribing you agree to our Privacy Policy.
              </p>
            )}
          </div>
        </div>

        <div className="h-px w-full bg-white/12" />

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="flex flex-col gap-5 sm:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="font-serif text-[40px] leading-[1.1] tracking-[-0.4px] text-on-panel"
            >
              lumé.
            </Link>
            <div className="text-[16px] leading-[1.5] text-on-panel/65">
              <p>Considered essentials for modern living.</p>
              <p>Designed in Copenhagen, made responsibly.</p>
            </div>
            <div className="flex items-center gap-2.5">
              {[
                { label: "Instagram", icon: "/icons/social-instagram.svg" },
                { label: "TikTok", icon: "/icons/social-tiktok.svg" },
                { label: "Pinterest", icon: "/icons/social-pinterest.svg" },
                { label: "YouTube", icon: "/icons/social-youtube.svg" },
              ].map(({ label, icon }) => (
                <a
                  key={label}
                  href="#footer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-white/20 text-on-panel transition-colors hover:border-white/50"
                >
                  <Image src={icon} alt="" width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-on-panel/50">
              Shop
            </p>
            {SHOP_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[16px] leading-[1.5] text-on-panel transition-opacity hover:opacity-75"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-on-panel/50">
              Help
            </p>
            {HELP_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[16px] leading-[1.5] text-on-panel transition-opacity hover:opacity-75"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-on-panel/50">
              Company
            </p>
            {COMPANY_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[16px] leading-[1.5] text-on-panel transition-opacity hover:opacity-75"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-3.5 lg:col-span-2">
            <p className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-on-panel/50">
              Get in touch
            </p>
            <a
              href="mailto:hello@lume.store"
              className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-on-panel hover:underline"
            >
              hello@lume.store
            </a>
            <p className="text-[16px] leading-[1.5] text-on-panel/75">
              +1 (555) 014-2026
            </p>
            <p className="text-[14px] leading-[1.5] text-on-panel/50">
              Mon–Sun · 8am–10pm
            </p>
          </div>
        </div>

        <div className="h-px w-full bg-white/12" />

        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-[14px] leading-[1.5] text-on-panel/55">
            © 2026 lumé Studio. All rights reserved.{"   "}Privacy{"   "}·{"   "}
            Terms{"   "}·{"   "}Cookies
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="rounded-[8px] bg-white/10 px-3 py-[7px] text-[13px] font-medium leading-[1.2] text-on-panel"
              >
                {method}
              </span>
            ))}
          </div>
        </div>

        <div
          className="flex h-[100px] items-start justify-center overflow-hidden sm:h-[180px] lg:h-[300px]"
          aria-hidden="true"
        >
          <p className="-mt-2 select-none font-serif text-[130px] leading-none tracking-[-0.04em] text-accent sm:text-[240px] lg:-mt-[30px] lg:text-[360px] xl:text-[440px]">
            lumé.
          </p>
        </div>
      </Container>
    </footer>
  );
}
