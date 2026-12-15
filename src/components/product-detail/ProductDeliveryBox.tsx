import { useState } from "react";
import { Truck, ChevronDown, Check } from "lucide-react";
import type { Product } from "../../types/product";

export function ProductDeliveryBox({ product }: { product: Product }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="mt-5 space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
        <span>Payment Methods</span>
        <span className="rounded border border-slate-200 px-2 py-0.5 font-bold text-blue-900">
          VISA
        </span>
        <span className="rounded border border-slate-200 px-2 py-0.5 font-bold text-amber-700">
          Mastercard
        </span>
        <span className="rounded border border-slate-200 px-2 py-0.5 font-bold text-emerald-700">
          M-PESA
        </span>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <div className="flex items-start gap-3">
            <Truck className="mt-0.5 h-5 w-5 text-slate-700" />
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Delivery &amp; Collection Options
              </p>
              <p className="text-xs text-slate-500">
                {product.warrantyMonths} Months Warranty Included
              </p>
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 text-slate-500 transition ${open ? "rotate-180" : ""}`}
          />
        </button>

        {open && (
          <div className="space-y-1.5 border-t border-slate-100 px-4 py-3 text-xs text-slate-600">
            <p className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Nationwide courier dispatch &amp; store pickup
            </p>
            <p className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              {product.warrantyMonths}-month warranty coverage
            </p>
          </div>
        )}
      </div>
    </div>
  );
}