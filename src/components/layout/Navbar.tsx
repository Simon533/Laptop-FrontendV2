import { Link } from "react-router-dom";
import { ShoppingCart, Search } from "lucide-react";
import { useCartStore } from "../../store/cart.store";

interface NavbarProps {
  search?: string;
  onSearchChange?: (value: string) => void;
}

export function Navbar({ search = "", onSearchChange }: NavbarProps) {
  const openCart = useCartStore((s) => s.openCart);
  const totalCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4">
        <Link to="/" className="text-lg font-bold tracking-tight text-[#14286b]">
          TECHSTORE
        </Link>

        {onSearchChange && (
          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search laptops, brands, processors..."
              className="h-9 w-full rounded-md border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-800 outline-none focus:border-[#14286b] focus:bg-white"
            />
          </div>
        )}

        <button
          type="button"
          onClick={openCart}
          className="relative inline-flex h-9 items-center gap-2 rounded-md border border-slate-200 px-3 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          <ShoppingCart className="h-4 w-4 text-[#14286b]" />
          <span>Cart</span>
          <span className="rounded-full bg-[#14286b] px-2 py-0.5 text-[11px] text-white">
            {totalCount}
          </span>
        </button>
      </div>
    </header>
  );
}