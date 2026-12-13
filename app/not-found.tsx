import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/Button";

export default function GlobalNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Header />
      <main className="flex flex-1 items-center py-20">
        <Container className="flex flex-col items-center gap-5 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.96px] text-secondary">
            404 · Page Not Found
          </p>
          <h1 className="font-serif text-[48px] leading-[1.05] tracking-[-1.2px] md:text-[72px]">
            Page <span className="italic">not found</span>
          </h1>
          <p className="max-w-[460px] text-[16px] leading-[1.6] text-secondary">
            The page you requested doesn’t exist or may have moved. Return home
            or browse the collection.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button href="/shop" variant="primary">
              Browse shop
            </Button>
            <Button href="/" variant="outline" showIcon={false}>
              Back to home
            </Button>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
