import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Section, SectionHeader } from "@/components/layout/Section";
import { ProductPurchaseSection } from "@/components/product/ProductPurchaseSection";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductStoryBento } from "@/components/product/ProductStoryBento";
import { ProductGrid } from "@/components/ui/ProductGrid";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { getReviewsForProduct } from "@/data/reviews";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found — lumé." };
  }
  return {
    title: `${product.name} — lumé.`,
    description: product.description,
  };
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

function ProductDetailFallback() {
  return (
    <>
      <Container className="pb-6 pt-4">
        <div className="h-5 w-64 animate-pulse rounded-full bg-muted" />
      </Container>
      <Section>
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start xl:gap-14">
          <div className="h-[440px] w-full animate-pulse rounded-[32px] bg-muted sm:h-[580px] lg:h-[620px] lg:w-[54%] lg:shrink-0 xl:h-[760px] xl:w-[616px]" />
          <div className="flex min-w-0 flex-1 flex-col gap-6">
            <div className="h-5 w-40 animate-pulse rounded-full bg-muted" />
            <div className="h-12 w-3/4 animate-pulse rounded-[16px] bg-muted" />
            <div className="h-8 w-32 animate-pulse rounded-full bg-muted" />
            <div className="h-20 w-full animate-pulse rounded-[16px] bg-muted" />
            <div className="h-px w-full bg-border" />
            <div className="flex gap-3">
              <div className="size-12 animate-pulse rounded-full bg-muted" />
              <div className="size-12 animate-pulse rounded-full bg-muted" />
              <div className="size-12 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="h-14 w-full animate-pulse rounded-full bg-muted" />
          </div>
        </div>
      </Section>
    </>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);
  const reviews = getReviewsForProduct(product.id);
  const isSale =
    Boolean(product.discountPercent) ||
    Boolean(product.badge && product.badge.startsWith("-"));

  return (
    <>
      <Container className="pb-6 pt-4">
        <nav
          aria-label="Breadcrumb"
          className="text-[14px] leading-[1.5] text-secondary"
        >
          <Link href="/" className="hover:text-primary">
            Home
          </Link>
          {"   /   "}
          <Link
            href={`/shop?category=${encodeURIComponent(product.category)}`}
            className="hover:text-primary"
          >
            {product.category}
          </Link>
          {product.subCategory && (
            <>
              {"   /   "}
              <Link
                href={`/shop?category=${encodeURIComponent(product.category)}`}
                className="hover:text-primary"
              >
                {product.subCategory}
              </Link>
            </>
          )}
          {"   /   "}
          <span className="text-primary">{product.name}</span>
        </nav>
      </Container>

      <Section>
        <ProductPurchaseSection
          key={product.id}
          product={product}
          isSale={isSale}
        />
      </Section>

      <ProductStoryBento product={product} />

      <ProductReviews
        key={product.id}
        rating={product.rating}
        reviewCount={product.reviewCount}
        initialReviews={reviews}
        productName={product.name}
      />

      <Section>
        <SectionHeader
          title={
            <>
              You may <span className="italic">also like</span>
            </>
          }
          className="mb-10"
        />
        <ProductGrid products={relatedProducts} columns={4} showQuickAdd />
      </Section>
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Header />
      <main className="flex-1">
        <Suspense fallback={<ProductDetailFallback />}>
          <ProductDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
