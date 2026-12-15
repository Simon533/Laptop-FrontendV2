import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { GitCompareArrows, Search, Heart, ShoppingCart } from "lucide-react";
import type { Product } from "../../types/product";

function formatKsh(amount: number) {
  return `KSH${new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

interface CatalogProductCardProps {
  product: Product;
  onAddToCart: (product: Product, qty: number) => void;
}

export function CatalogProductCard({
  product,
  onAddToCart,
}: CatalogProductCardProps) {
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  const productSlugOrId = encodeURIComponent(String(product.id ?? product.serialNumber));
  const productUrl = `/products/${productSlugOrId}`;
  const canBuy = product.isAvailable && product.stockQuantity > 0;
  const maxQty = Math.max(1, product.stockQuantity);

  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice! : product.price;

  return (
    <article
      onClick={() => navigate(productUrl)}
      className="group relative flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-md"
    >
      <div>
        <div className="relative mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-slate-50 p-3">
          <Link
            to={productUrl}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full items-center justify-center text-center text-xs text-slate-500"
          >
            <div>
              <p className="font-semibold text-slate-700">{product.model}</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {product.color} • {product.screenSize}
              </p>
            </div>
          </Link>

          <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5 rounded-lg border border-slate-200 bg-white p-1.5 opacity-90 shadow-xs transition group-hover:opacity-100">
            <button
              type="button"
              aria-label="Compare product"
              onClick={(e) => e.stopPropagation()}
              className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <GitCompareArrows className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Inspect product"
              onClick={(e) => {
                e.stopPropagation();
                navigate(productUrl);
              }}
              className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Save to wishlist"
              onClick={(e) => e.stopPropagation()}
              className="rounded p-1 text-slate-600 hover:bg-slate-100 hover:text-rose-600"
            >
              <Heart className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <Link
          to={productUrl}
          onClick={(e) => e.stopPropagation()}
          className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900 hover:text-[#14286b]"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-xs text-slate-400">{product.brand}</p>
      </div>

      <div className="mt-4 space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-sm font-bold text-slate-950">
            {formatKsh(displayPrice)}
          </span>
          {hasDiscount && (
            <span className="text-xs text-slate-400 line-through">
              {formatKsh(product.price)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-9 items-center rounded-md border border-slate-200 bg-white text-xs font-medium text-slate-700">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQty((q) => Math.max(1, q - 1));
              }}
              disabled={!canBuy || qty <= 1}
              className="h-full px-2.5 hover:bg-slate-50 disabled:opacity-40"
            >
              −
            </button>
            <span className="min-w-6 text-center">{qty}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQty((q) => Math.min(maxQty, q + 1));
              }}
              disabled={!canBuy || qty >= maxQty}
              className="h-full px-2.5 hover:bg-slate-50 disabled:opacity-40"
            >
              +
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (!canBuy) return;
              onAddToCart(product, qty);
            }}
            disabled={!canBuy}
            className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md bg-[#14286b] px-3 text-xs font-semibold text-white transition hover:bg-[#0f1f54] disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            <span>{canBuy ? "Add To Cart" : "Out of Stock"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}