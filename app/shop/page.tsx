import type { Metadata } from "next";
import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/layout/Container";
import { ShopClient } from "@/components/shop/ShopClient";

export const metadata: Metadata = {
  title: "Shop All — lumé.",
  description:
    "Explore the full lumé collection of quiet luxury essentials across apparel, leather bags, footwear, accessories, audio, watches, and home.",
};

function ShopFallback() {
  return (
    <Container className="py-12">
      <div className="h-12 w-64 animate-pulse rounded-full bg-muted" />
    </Container>
  );
}

export default function ShopPage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<ShopFallback />}>
          <ShopClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
