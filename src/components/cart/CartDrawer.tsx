import { Link } from "react-router";
import { X, Trash2 } from "lucide-react";
import { getProductKey, useCartStore } from "../../store/cart.store";
import type { Product } from "../../types/product";

function formatKsh(amount: number) {
  return `KSH${new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

function getUnitPrice(product: Product): number {
  const base = Number(product.price) || 0;
  const discount = product.discountPrice;
  if (
    typeof discount === "number" &&
    Number.isFinite(discount) &&
    discount > 0 &&
    discount < base
  ) {
    return discount;
  }
  return base;
}

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem } = useCartStore();

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, { product, quantity }) =>
      product ? sum + getUnitPrice(product) * quantity : sum,
    0
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-slate-900/40" onClick={closeCart} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <h2 className="text-base font-bold text-slate-900">Shopping Cart</h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded p-1 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500">
              Your cart is currently empty.
            </p>
          ) : (
            items.map(({ product, quantity }) => {
              if (!product) return null;
              const key = getProductKey(product);
              const unitPrice = getUnitPrice(product);
              const maxQty = Math.max(
                1,
                Number(product.stockQuantity) || quantity
              );

              return (
                <div
                  key={key}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 p-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-sm font-semibold text-slate-900">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {product.model} · {product.ram} GB · {product.operatingSystem}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-600">
                      {formatKsh(unitPrice)}
                    </p>

                    <div className="mt-2.5 flex items-center gap-2">
                      <div className="flex h-7 items-center rounded border border-slate-200 text-xs">
                        <button
                          type="button"
                          onClick={() => updateQty(key, quantity - 1)}
                          className="h-full px-2 hover:bg-slate-50"
                        >
                          −
                        </button>
                        <span className="px-2">{quantity}</span>
                        <button
                          type="button"
                          disabled={quantity >= maxQty}
                          onClick={() => updateQty(key, quantity + 1)}
                          className="h-full px-2 hover:bg-slate-50 disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(key)}
                        aria-label="Remove item"
                        className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-slate-200 p-5">
          <div className="mb-4 flex items-center justify-between text-sm">
            <span className="text-slate-600">Subtotal</span>
            <span className="text-base font-bold text-slate-950">
              {formatKsh(subtotal)}
            </span>
          </div>
          <Link
            to="/checkout"
            onClick={closeCart}
            className="block w-full rounded-md bg-[#14286b] py-2.5 text-center text-sm font-semibold text-white hover:bg-[#0f1f54]"
          >
            Proceed to Checkout
          </Link>
        </div>
      </aside>
    </div>
  );
}