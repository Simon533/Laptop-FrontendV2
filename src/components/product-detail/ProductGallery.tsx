import { useState } from "react";
import { Maximize2 } from "lucide-react";
import type { Product } from "../../types/product";

export function ProductGallery({ product }: { product: Product }) {
  const [selectedThumb, setSelectedThumb] = useState(0);
  const views = ["Front View", "Side Angle", "Display", "Chassis"];

  return (
    <div className="flex gap-4">
      <div className="flex w-16 shrink-0 flex-col gap-2.5">
        {views.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => setSelectedThumb(idx)}
            className={`flex aspect-square items-center justify-center rounded-md border p-1.5 text-[10px] text-slate-500 transition ${
              selectedThumb === idx
                ? "border-slate-900 ring-1 ring-slate-900"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            {idx + 1}
          </button>
        ))}
      </div>

      <div className="relative flex min-h-[360px] flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white p-6">
        <div className="text-center">
          <p className="text-base font-semibold text-slate-800">{product.name}</p>
          <p className="mt-1 text-xs text-slate-500">
            {views[selectedThumb]} • {product.color}
          </p>
        </div>

        <button
          type="button"
          aria-label="Expand image"
          className="absolute bottom-3.5 left-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-xs hover:bg-slate-50"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}