import { X } from "lucide-react";

interface FilterSidebarProps {
  brand?: string;
  ram?: number;
  inStock?: boolean;
  onBrandChange: (brand?: string) => void;
  onRamChange: (ram?: number) => void;
  onInStockChange: (inStock: boolean) => void;
  onReset: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const BRANDS = ["Apple", "Lenovo", "HP", "Dell", "ASUS"];
const RAM_OPTIONS = [8, 16, 32, 64];

export function FilterSidebar({
  brand,
  ram,
  inStock,
  onBrandChange,
  onRamChange,
  onInStockChange,
  onReset,
  mobileOpen = false,
  onCloseMobile,
}: FilterSidebarProps) {
  const content = (
    <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-sm font-bold text-slate-900">Filter Products</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-medium text-[#14286b] hover:underline"
          >
            Reset
          </button>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close filters"
              className="rounded p-1 text-slate-500 hover:bg-slate-100 lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Brand */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Brand
        </p>
        <div className="space-y-1.5">
          {BRANDS.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => onBrandChange(brand === b ? undefined : b)}
              className={`block w-full rounded-md px-2.5 py-1.5 text-left text-xs transition ${
                brand === b
                  ? "bg-[#14286b] font-semibold text-white"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* RAM */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Memory (RAM)
        </p>
        <div className="grid grid-cols-2 gap-2">
          {RAM_OPTIONS.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onRamChange(ram === r ? undefined : r)}
              className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition ${
                ram === r
                  ? "border-[#14286b] bg-[#14286b] text-white"
                  : "border-slate-200 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {r} GB
            </button>
          ))}
        </div>
      </div>

      {/* Availability */}
      <label className="flex cursor-pointer items-center gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
        <input
          type="checkbox"
          checked={Boolean(inStock)}
          onChange={(e) => onInStockChange(e.target.checked)}
          className="h-4 w-4 rounded border-slate-300 text-[#14286b]"
        />
        <span>In stock only</span>
      </label>
    </div>
  );

  return (
    <>
      <aside className="hidden w-60 shrink-0 lg:block">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-900/40" onClick={onCloseMobile} />
          <div className="relative z-10 h-full w-72 overflow-y-auto bg-slate-50 p-4">
            {content}
          </div>
        </div>
      )}
    </>
  );
}