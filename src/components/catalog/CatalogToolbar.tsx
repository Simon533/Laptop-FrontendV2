import { SlidersHorizontal } from "lucide-react";

type CatalogSort = "price_asc" | "price_desc" | "newest";

interface CatalogToolbarProps {
  totalCount: number;
  page: number;
  pageSize: number;
  sort?: CatalogSort;
  onSortChange: (sort?: CatalogSort) => void;
  onOpenMobileFilters: () => void;
}

export default function CatalogToolbar({
  totalCount,
  page,
  pageSize,
  sort,
  onSortChange,
  onOpenMobileFilters,
}: CatalogToolbarProps) {
  const firstItem = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastItem = Math.min(page * pageSize, totalCount);

  const handleSortChange = (value: string) => {
    switch (value) {
      case "price_asc":
      case "price_desc":
      case "newest":
        onSortChange(value);
        break;
      default:
        onSortChange(undefined);
    }
  };

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-xs text-slate-500">
        Showing {firstItem}-{lastItem} of {totalCount} products
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenMobileFilters}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>

        <label className="flex items-center gap-2 text-xs text-slate-600">
          <span>Sort by</span>
          <select
            value={sort ?? ""}
            onChange={(event) => handleSortChange(event.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-[#14286b]"
          >
            <option value="">Featured</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="newest">Newest</option>
          </select>
        </label>
      </div>
    </div>
  );
}