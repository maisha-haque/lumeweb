import { BestSellersSection } from "@/components/home/BestSellersSection";
import { CategoryBento } from "@/components/home/CategoryBento";
import { HeroSection } from "@/components/home/HeroSection";
import { SaleBanner } from "@/components/home/SaleBanner";
import { ServiceHighlights } from "@/components/home/ServiceHighlights";
import { ValueMarquee } from "@/components/home/ValueMarquee";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-primary">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ValueMarquee />
        <CategoryBento />
        <BestSellersSection />
        <SaleBanner />
        <ServiceHighlights />
      </main>
      <Footer />
    </div>
  );
}
