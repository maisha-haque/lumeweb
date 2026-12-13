"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { useEscapeDialog } from "@/lib/useEscapeDialog";

interface ProductGalleryProps {
  images: string[];
  activeImage?: string;
  selectedColor?: string;
  productName: string;
  badge?: string;
  isSale?: boolean;
}

export function ProductGallery({
  images,
  activeImage,
  selectedColor,
  productName,
  badge,
  isSale = false,
}: ProductGalleryProps) {
  const primaryImage = activeImage ?? images[0] ?? "/images/tote.png";
  const imageAlt = selectedColor
    ? `${productName} in ${selectedColor}`
    : productName;
  const [lightboxOpen, setLightboxOpen] = useState(false);
  useEscapeDialog(lightboxOpen, () => setLightboxOpen(false));

  return (
    <>
      <div className="w-full lg:w-[54%] lg:shrink-0 xl:w-[616px]">
        <div className="relative h-[440px] w-full overflow-hidden rounded-[32px] bg-muted sm:h-[580px] lg:h-[620px] xl:h-[760px]">
          <Image
            src={primaryImage}
            alt={imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 616px"
            className="object-cover"
          />

          {badge && (
            <span
              className={`absolute left-6 top-6 rounded-full px-3.5 py-[7px] text-[13px] font-medium leading-[1.2] ${
                isSale
                  ? "bg-sale text-on-sale"
                  : "bg-accent text-on-accent"
              }`}
            >
              {isSale && !badge.toLowerCase().includes("sale")
                ? `${badge} Sale`
                : badge}
            </span>
          )}

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Zoom image of ${productName}`}
            className="absolute right-6 top-6 flex size-12 items-center justify-center rounded-full border border-border bg-surface text-primary transition-transform hover:scale-105 cursor-pointer"
          >
            <Image
              src="/icons/pdp-zoom.svg"
              alt=""
              width={20}
              height={20}
              className="dark:invert"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs dark:bg-black/75"
            />
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              role="dialog"
              aria-modal="true"
              aria-label={`Zoomed image of ${productName}`}
              className="relative z-10 h-[80vh] w-full max-w-[780px] overflow-hidden rounded-[28px] bg-surface"
            >
              <Image
                src={primaryImage}
                alt={imageAlt}
                fill
                sizes="780px"
                className="object-contain p-4"
              />
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close zoomed image"
                className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-inverse text-text-inverse cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
