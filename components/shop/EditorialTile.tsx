import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function EditorialTile() {
  return (
    <div className="relative flex h-[470px] w-full flex-col justify-between overflow-hidden rounded-[24px] bg-muted p-8">
      <Image
        src="/images/apparel.png"
        alt="The Linen Edit: 5 ways to wear it"
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 312px"
        className="object-cover"
      />

      <div className="relative z-10 flex w-full flex-col gap-3 rounded-[20px] bg-surface/85 p-5 backdrop-blur-[10px] dark:border dark:border-white/12">
        <p className="text-[12px] font-semibold uppercase leading-[1.2] tracking-[0.96px] text-secondary">
          Style guide
        </p>
        <p className="font-serif text-[34px] leading-[1.1] tracking-[-0.34px] text-primary">
          <span className="block">The Linen Edit:</span>
          <span className="block italic">5 ways to wear it</span>
        </p>
      </div>

      <div className="relative z-10">
        <Button href="/products/isla-linen-shirt" variant="accent">
          Read the story
        </Button>
      </div>
    </div>
  );
}
