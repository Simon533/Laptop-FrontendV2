import { useState } from "react";
import { Heart, GitCompareArrows, Mail, MessageCircle } from "lucide-react";
import type { Product } from "../../types/product";

function formatKsh(amount: number) {
  return `KSH${new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

interface ProductBuyBoxProps {
  product: Product;
  onAddToCart: (qty: number) => void;
  onBuyNow: (qty: number) => void;
}

export function ProductBuyBox({
  product,
  onAddToCart,
  onBuyNow,
}: ProductBuyBoxProps) {
  const [qty, setQty] = useState(1);
  const [showFullDesc, setShowFullDesc] = useState(false);

  const canBuy = product.isAvailable && product.stockQuantity > 0;
  const maxQty = Math.max(1, product.stockQuantity);
  const hasDiscount =
    typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price;
  const displayPrice = hasDiscount ? product.discountPrice! : product.price;

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold leading-snug text-slate-950">
          {product.name}
        </h1>
        <p className="mt-1.5 text-xs uppercase tracking-wide text-slate-500">
          SKU:{" "}
          <span className="font-medium text-slate-700">{product.serialNumber}</span>
          {" • "}
          <span>{canBuy ? `${product.stockQuantity} in stock` : "Out of stock"}</span>
        </p>
      </div>

      <div className="flex items-baseline gap-3 border-b border-slate-100 pb-4">
        <span className="text-2xl font-bold text-slate-950">
          {formatKsh(displayPrice)}
        </span>
        {hasDiscount && (
          <span className="text-sm text-slate-400 line-through">
            {formatKsh(product.price)}
          </span>
        )}
      </div>

      <div className="space-y-2 text-sm text-slate-600">
        <p className={showFullDesc ? "" : "line-clamp-3"}>{product.description}</p>
        <div className="flex items-center justify-between pt-1 text-xs">
          <button
            type="button"
            onClick={() => setShowFullDesc((v) => !v)}
            className="underline hover:text-slate-900"
          >
            {showFullDesc ? "Show Less" : "Read More"}
          </button>
          <a href="#specs" className="underline hover:text-slate-900">
            Delivery &amp; Returns
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <div className="flex h-11 items-center rounded-md border border-slate-200 bg-white text-sm font-medium text-slate-800">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            disabled={!canBuy || qty <= 1}
            className="h-full px-3 hover:bg-slate-50 disabled:opacity-40"
          >
            −
          </button>
          <span className="min-w-8 text-center">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
            disabled={!canBuy || qty >= maxQty}
            className="h-full px-3 hover:bg-slate-50 disabled:opacity-40"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={() => canBuy && onAddToCart(qty)}
          disabled={!canBuy}
          className="h-11 flex-1 rounded-md bg-[#14286b] px-5 text-sm font-semibold text-white transition hover:bg-[#0f1f54] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {canBuy ? "Add To Cart" : "Unavailable"}
        </button>

        <button
          type="button"
          onClick={() => canBuy && onBuyNow(qty)}
          disabled={!canBuy}
          className="h-11 flex-1 rounded-md bg-[#14286b] px-5 text-sm font-semibold text-white transition hover:bg-[#0f1f54] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Buy Now
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4 pt-1 text-xs text-slate-700">
        <div className="flex items-center gap-5">
          <button type="button" className="flex items-center gap-1.5 hover:text-slate-950">
            <Heart className="h-4 w-4" />
            <span>Add To Wishlist</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 hover:text-slate-950"
          >
            <GitCompareArrows className="h-4 w-4" />
            <span>Compare</span>
          </button>
        </div>

        <div className="flex items-center gap-2 rounded-md bg-rose-50/70 px-3 py-1.5 text-rose-900">
          <span>Share</span>
          <Mail className="h-3.5 w-3.5" />
          <MessageCircle className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}