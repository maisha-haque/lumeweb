"use client";

import { X } from "lucide-react";
import { DEFAULT_MAX_PRICE, DEFAULT_MIN_PRICE } from "@/lib/filters";
import type { ProductCategory, ProductFilterState } from "@/types/product";

interface ActiveFilterChipsProps {
  filters: ProductFilterState;
  onRemoveCategory: (category: ProductCategory) => void;
  onResetPrice: () => void;
  onRemoveSize: (size: string) => void;
  onRemoveColor: (color: string) => void;
  onResetRating: () => void;
  onRemoveMaterial: (material: string) => void;
  onResetInStock: () => void;
  onResetQuery: () => void;
  onResetSpecialFlags: () => void;
}

export function ActiveFilterChips({
  filters,
  onRemoveCategory,
  onResetPrice,
  onRemoveSize,
  onRemoveColor,
  onResetRating,
  onRemoveMaterial,
  onResetInStock,
  onResetQuery,
  onResetSpecialFlags,
}: ActiveFilterChipsProps) {
  const chips: { key: string; label: string; onRemove: () => void }[] = [];

  for (const cat of filters.categories) {
    chips.push({
      key: `cat-${cat}`,
      label: cat,
      onRemove: () => onRemoveCategory(cat),
    });
  }

  if (
    filters.minPrice !== DEFAULT_MIN_PRICE ||
    filters.maxPrice !== DEFAULT_MAX_PRICE
  ) {
    chips.push({
      key: "price",
      label: `$${filters.minPrice} – $${filters.maxPrice}`,
      onRemove: onResetPrice,
    });
  }

  for (const size of filters.sizes) {
    chips.push({
      key: `size-${size}`,
      label: `Size ${size}`,
      onRemove: () => onRemoveSize(size),
    });
  }

  for (const color of filters.colors) {
    chips.push({
      key: `color-${color}`,
      label: color,
      onRemove: () => onRemoveColor(color),
    });
  }

  if (filters.minRating !== null) {
    chips.push({
      key: "rating",
      label: `${filters.minRating}★ & up`,
      onRemove: onResetRating,
    });
  }

  for (const material of filters.materials) {
    chips.push({
      key: `mat-${material}`,
      label: material,
      onRemove: () => onRemoveMaterial(material),
    });
  }

  if (filters.inStockOnly) {
    chips.push({
      key: "inStock",
      label: "In stock",
      onRemove: onResetInStock,
    });
  }

  if (filters.onlyNew) {
    chips.push({
      key: "new",
      label: "New arrivals",
      onRemove: onResetSpecialFlags,
    });
  }

  if (filters.onlySale) {
    chips.push({
      key: "sale",
      label: "On sale",
      onRemove: onResetSpecialFlags,
    });
  }

  if (filters.query.trim()) {
    chips.push({
      key: "query",
      label: `“${filters.query.trim()}”`,
      onRemove: onResetQuery,
    });
  }

  if (chips.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[13px] font-medium leading-[1.2] text-secondary">
        Active:
      </span>
      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-[18px] py-[10px] text-[15px] font-medium leading-[1.2] text-primary transition-colors hover:bg-muted cursor-pointer"
        >
          <span>{chip.label}</span>
          <X className="size-[14px] text-secondary" />
        </button>
      ))}
    </div>
  );
}
