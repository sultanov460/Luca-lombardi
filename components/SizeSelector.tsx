import { ProductSize } from "@/types/product";
import clsx from "clsx";

interface SizeSelectorProps {
  sizes: ProductSize[];
  selectedSizeId: number | null;
  onSelect: (sizeId: number) => void;
}

export const SizeSelector = ({
  sizes,
  selectedSizeId,
  onSelect,
}: SizeSelectorProps) => {
  const selected = sizes.find((s) => s.id === selectedSizeId);
  return (
    <fieldset className="mt-9">
      <legend className="mb-3 flex w-full justify-between font-semibold">
        Size
        {selected && selected.stock <= 3 && (
          <span className="font-normal text-wine">
            Only {selected.stock} left
          </span>
        )}
      </legend>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const soldOut = size.stock <= 0;
          const isSelected = size.id === selectedSizeId;
          return (
            <button
              key={size.id}
              type="button"
              disabled={soldOut}
              aria-pressed={isSelected}
              aria-label={`${size.label}${soldOut ? ", sold out" : ""}`}
              onClick={() => onSelect(size.id)}
              className={clsx(
                "h-12 min-w-12 border px-3 font-medium transition-colors duration-300",
                isSelected
                  ? "border-ink bg-ink text-white"
                  : "border-ink/25 hover:border-ink",
                soldOut &&
                  "cursor-not-allowed! border-ink/15! text-soft/60 line-through",
              )}
            >
              {size.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
};
