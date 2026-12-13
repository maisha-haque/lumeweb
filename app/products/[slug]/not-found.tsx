import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";

export default function ProductNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Header />
      <main className="flex flex-1 items-center py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.96px] text-secondary">
            404 · Not Found
          </p>
          <h1 className="font-serif text-[48px] leading-[1.05] tracking-[-1.2px] md:text-[72px]">
            Product <span className="italic">not found</span>
          </h1>
          <p className="max-w-[460px] text-[16px] leading-[1.6] text-secondary">
            We couldn’t find the piece you’re looking for. Explore the full lumé
            collection to discover our current essentials.
          </p>
          <Button href="/shop" variant="primary">
            Back to shop
          </Button>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
