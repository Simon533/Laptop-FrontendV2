import { Link, useNavigate } from "react-router";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import type { Product } from "../../types/product";

export function ProductBreadcrumb({ product }: { product: Product }) {
  const navigate = useNavigate();

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
      <nav className="flex flex-wrap items-center gap-1.5">
        <Link to="/" className="hover:text-slate-900">
          {product.brand}
        </Link>
        <span>/</span>
        <Link to="/" className="hover:text-slate-900">
          Computers &amp; Laptops
        </Link>
        <span>/</span>
        <span className="text-slate-400">{product.name}</span>
      </nav>

      <div className="flex items-center gap-2 text-slate-600">
        <button
          type="button"
          aria-label="Back"
          onClick={() => navigate(-1)}
          className="rounded p-1 hover:bg-slate-100"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <Link to="/" aria-label="Catalog grid" className="rounded p-1 hover:bg-slate-100">
          <LayoutGrid className="h-4 w-4" />
        </Link>
        <button
          type="button"
          aria-label="Forward"
          onClick={() => navigate(1)}
          className="rounded p-1 hover:bg-slate-100"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}