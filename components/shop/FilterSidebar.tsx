"use client";

import { Check, ChevronDown, SlidersHorizontal, Star } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Switch } from "@/components/ui/Switch";
import { ALL_CATEGORIES } from "@/data/categories";
import type {
  ProductCategory,
  ProductColor,
  ProductFilterState,
} from "@/types/product";

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL"];
const RATING_OPTIONS = [4.8, 4.5, 4.0];

interface FilterGroupProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

function FilterGroup({
  title,
  defaultOpen = true,
  children,
}: FilterGroupProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="flex w-full flex-col gap-4 border-t border-border py-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex w-full items-center justify-between text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="text-[15px] font-medium leading-[1.2] text-primary">
          {title}
        </span>
        <ChevronDown
          className={`size-4 text-primary transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      {open && <div className="flex flex-col gap-3">{children}</div>}
    </div>
  );
}

interface FilterSidebarProps {
  filters: ProductFilterState;
  categoryCounts: Record<ProductCategory, number>;
  availableColors: ProductColor[];
  availableMaterials: string[];
  onToggleCategory: (category: ProductCategory) => void;
  onPriceChange: (min: number, max: number) => void;
  onToggleSize: (size: string) => void;
  onToggleColor: (colorName: string) => void;
  onSelectRating: (rating: number | null) => void;
  onToggleMaterial: (material: string) => void;
  onToggleInStock: (checked: boolean) => void;
  onClearAll: () => void;
}

export function FilterSidebar({
  filters,
  categoryCounts,
  availableColors,
  availableMaterials,
  onToggleCategory,
  onPriceChange,
  onToggleSize,
  onToggleColor,
  onSelectRating,
  onToggleMaterial,
  onToggleInStock,
  onClearAll,
}: FilterSidebarProps) {
  const [editingMin, setEditingMin] = useState<string | null>(null);
  const [editingMax, setEditingMax] = useState<string | null>(null);

  const commitMinDraft = () => {
    if (editingMin === null) return;
    const parsed = editingMin === "" ? 0 : Number(editingMin);
    const clamped = Math.max(0, Math.min(parsed, filters.maxPrice));
    onPriceChange(clamped, filters.maxPrice);
    setEditingMin(null);
  };

  const commitMaxDraft = () => {
    if (editingMax === null) return;
    const parsed = editingMax === "" ? 300 : Number(editingMax);
    const clamped = Math.min(300, Math.max(parsed, filters.minPrice));
    onPriceChange(filters.minPrice, clamped);
    setEditingMax(null);
  };
  return (
    <div className="flex w-full flex-col">
      <div className="flex w-full items-center justify-between pb-5">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-[18px] text-primary" />
          <h2 className="text-[18px] font-semibold leading-[1.4] tracking-[-0.09px] text-primary">
            Filters
          </h2>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="text-[13px] font-medium leading-[1.2] text-secondary underline underline-offset-4 hover:text-primary cursor-pointer"
        >
          Clear all
        </button>
      </div>

      <FilterGroup title="Category" defaultOpen>
        {ALL_CATEGORIES.map((category) => {
          const checked = filters.categories.includes(category);
          return (
            <label
              key={category}
              className="flex items-center gap-3 cursor-pointer"
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleCategory(category)}
                className={`flex size-5 shrink-0 items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                  checked
                    ? "bg-inverse text-text-inverse"
                    : "border-[1.5px] border-border bg-surface"
                }`}
              >
                {checked && <Check className="size-3.5" />}
              </button>
              <span className="text-[16px] leading-[1.5] text-primary">
                {category}
              </span>
              <span className="text-[14px] leading-[1.5] text-secondary">
                ({categoryCounts[category]})
              </span>
            </label>
          );
        })}
      </FilterGroup>

      <FilterGroup title="Price" defaultOpen>
        <div className="flex flex-col gap-3">
          <div className="relative flex h-5 w-full items-center">
            <div className="h-1 w-full rounded-[4px] bg-border" />
            <div
              className="absolute h-1 rounded-[4px] bg-inverse"
              style={{
                left: `${(filters.minPrice / 300) * 100}%`,
                right: `${100 - (filters.maxPrice / 300) * 100}%`,
              }}
            />
            <input
              type="range"
              min={0}
              max={300}
              step={5}
              value={filters.minPrice}
              aria-label="Minimum price"
              onChange={(e) => {
                const nextMin = Math.min(
                  Number(e.target.value),
                  filters.maxPrice
                );
                onPriceChange(nextMin, filters.maxPrice);
              }}
              className={`lume-range-thumb absolute inset-0 w-full ${
                filters.minPrice > 250 ? "z-20" : "z-10"
              }`}
            />
            <input
              type="range"
              min={0}
              max={300}
              step={5}
              value={filters.maxPrice}
              aria-label="Maximum price"
              onChange={(e) => {
                const nextMax = Math.max(
                  Number(e.target.value),
                  filters.minPrice
                );
                onPriceChange(filters.minPrice, nextMax);
              }}
              className="lume-range-thumb absolute inset-0 z-10 w-full"
            />
          </div>

          <div className="flex items-center gap-3">
            <input
              type="text"
              inputMode="numeric"
              value={editingMin !== null ? editingMin : `$${filters.minPrice}`}
              aria-label="Minimum price input"
              onFocus={() => setEditingMin(String(filters.minPrice))}
              onChange={(e) =>
                setEditingMin(e.target.value.replace(/\D/g, ""))
              }
              onBlur={commitMinDraft}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              className="w-full min-w-0 flex-1 rounded-[12px] border border-border bg-surface px-4 py-3 text-[16px] leading-[1.5] text-primary focus:outline-none"
            />

            <input
              type="text"
              inputMode="numeric"
              value={editingMax !== null ? editingMax : `$${filters.maxPrice}`}
              aria-label="Maximum price input"
              onFocus={() => setEditingMax(String(filters.maxPrice))}
              onChange={(e) =>
                setEditingMax(e.target.value.replace(/\D/g, ""))
              }
              onBlur={commitMaxDraft}
              onKeyDown={(e) => {
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              className="w-full min-w-0 flex-1 rounded-[12px] border border-border bg-surface px-4 py-3 text-[16px] leading-[1.5] text-primary focus:outline-none"
            />
          </div>
        </div>
      </FilterGroup>

      <FilterGroup title="Size" defaultOpen>
        <div className="flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => onToggleSize(size)}
                className={`flex h-11 w-12 items-center justify-center rounded-[12px] text-[15px] font-medium leading-[1.2] transition-colors cursor-pointer ${
                  active
                    ? "bg-inverse text-text-inverse"
                    : "border border-border bg-surface text-primary hover:bg-muted"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Color" defaultOpen>
        <div className="flex items-center gap-2.5">
          {availableColors.slice(0, 6).map((color) => {
            const active = filters.colors.includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                title={color.name}
                aria-label={`Filter by color ${color.name}`}
                aria-pressed={active}
                onClick={() => onToggleColor(color.name)}
                className={`size-8 shrink-0 rounded-full transition-transform hover:scale-105 cursor-pointer ${
                  active
                    ? "border-[2.5px] border-primary"
                    : "border border-border"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Rating" defaultOpen={false}>
        {RATING_OPTIONS.map((rating) => {
          const active = filters.minRating === rating;
          return (
            <button
              key={rating}
              type="button"
              onClick={() => onSelectRating(active ? null : rating)}
              className={`flex items-center justify-between rounded-[12px] px-3 py-2 text-[14px] transition-colors cursor-pointer ${
                active
                  ? "bg-inverse text-text-inverse"
                  : "bg-surface text-primary hover:bg-muted"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Star
                  className={`size-3.5 ${
                    active ? "fill-accent text-accent" : "fill-primary text-primary"
                  }`}
                />
                <span>{rating.toFixed(1)} & up</span>
              </span>
            </button>
          );
        })}
      </FilterGroup>

      <FilterGroup title="Material" defaultOpen={false}>
        {availableMaterials.map((material) => {
          const checked = filters.materials.includes(material);
          return (
            <label
              key={material}
              className="flex items-center gap-3 cursor-pointer"
            >
              <button
                type="button"
                role="checkbox"
                aria-checked={checked}
                onClick={() => onToggleMaterial(material)}
                className={`flex size-5 shrink-0 items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                  checked
                    ? "bg-inverse text-text-inverse"
                    : "border-[1.5px] border-border bg-surface"
                }`}
              >
                {checked && <Check className="size-3.5" />}
              </button>
              <span className="text-[15px] leading-[1.5] text-primary">
                {material}
              </span>
            </label>
          );
        })}
      </FilterGroup>

      <div className="flex w-full items-center justify-between border-t border-border pt-5">
        <label
          htmlFor="in-stock-switch"
          className="text-[15px] font-medium leading-[1.2] text-primary cursor-pointer"
        >
          In stock only
        </label>
        <Switch
          id="in-stock-switch"
          checked={filters.inStockOnly}
          onChange={onToggleInStock}
          ariaLabel="In stock only"
        />
      </div>
    </div>
  );
}
