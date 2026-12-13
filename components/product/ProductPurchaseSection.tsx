"use client";

import { useState } from "react";
import {
  getDefaultProductColor,
  getProductImageForColor,
} from "@/data/products";
import type { Product } from "@/types/product";
import { ProductBuyBox } from "./ProductBuyBox";
import { ProductGallery } from "./ProductGallery";

interface ProductPurchaseSectionProps {
  product: Product;
  isSale: boolean;
}

export function ProductPurchaseSection({
  product,
  isSale,
}: ProductPurchaseSectionProps) {
  const [selectedColor, setSelectedColor] = useState(() =>
    getDefaultProductColor(product)
  );

  const activeImage = getProductImageForColor(product, selectedColor);

  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-start xl:gap-14">
      <ProductGallery
        images={product.images}
        activeImage={activeImage}
        selectedColor={selectedColor}
        productName={product.name}
        badge={product.badge}
        isSale={isSale}
      />
      <ProductBuyBox
        product={product}
        selectedColor={selectedColor}
        onColorChange={setSelectedColor}
      />
    </div>
  );
}
