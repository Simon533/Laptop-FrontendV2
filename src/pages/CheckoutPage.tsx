import { useState } from "react";
import { Link } from "react-router";
import { StoreLayout } from "../components/layout/StoreLayout";
import { getProductKey, useCartStore } from "../store/cart.store";
import { useCreateOrder } from "../hooks/useOrders";
import type { Product } from "../types/product";

function formatKsh(amount: number) {
  return `KSH${new Intl.NumberFormat("en-KE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}

function getUnitPrice(product: Product) {
  return typeof product.discountPrice === "number" &&
    product.discountPrice > 0 &&
    product.discountPrice < product.price
    ? product.discountPrice
    : product.price;
}

export function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const createOrder = useCreateOrder();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const totalAmount = items.reduce(
    (sum, { product, quantity }) => sum + getUnitPrice(product) * quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0 || createOrder.isPending) return;

    createOrder.mutate(
      {
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        items: items.map(({ product, quantity }) => ({
          serialNumber: product.serialNumber,
          id: product.id,
          quantity,
        })),
      },
      {
        onSuccess: () => {
          clearCart();
          setCustomerName("");
          setPhone("");
          setAddress("");
        },
      }
    );
  };

  return (
    <StoreLayout>
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-6 text-xl font-bold text-slate-900">Checkout</h1>

        {createOrder.isSuccess ? (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-sm text-emerald-900">
            <p className="font-bold">Order placed successfully.</p>
            {createOrder.data?.orderNumber && (
              <p className="mt-1 text-xs">
                Reference: <strong>{createOrder.data.orderNumber}</strong>
              </p>
            )}
            <Link to="/" className="mt-3 inline-block font-semibold underline">
              Continue browsing
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            Your cart is empty.{" "}
            <Link to="/" className="font-semibold text-[#14286b] underline">
              Browse products
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-2">
            <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
              {createOrder.isError && (
                <div className="rounded-md border border-rose-200 bg-rose-50 p-3 text-xs text-rose-700">
                  {createOrder.error?.message || "Could not place order. Try again."}
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Full Name
                </label>
                <input
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-slate-200 px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Phone Number (M-PESA / Delivery)
                </label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="07XX XXX XXX"
                  className="mt-1 h-10 w-full rounded-md border border-slate-200 px-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700">
                  Delivery Address
                </label>
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-slate-200 px-3 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={createOrder.isPending}
                className="w-full rounded-md bg-[#14286b] py-2.5 text-sm font-semibold text-white hover:bg-[#0f1f54] disabled:bg-slate-300"
              >
                {createOrder.isPending ? "Submitting..." : "Place Order"}
              </button>
            </div>

            <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="text-sm font-bold text-slate-900">Order Summary</h2>
              {items.map(({ product, quantity }) => (
                <div
                  key={getProductKey(product)}
                  className="flex justify-between text-xs text-slate-700"
                >
                  <span className="line-clamp-1 pr-2">
                    {product.name} × {quantity}
                  </span>
                  <span className="font-semibold">
                    {formatKsh(getUnitPrice(product) * quantity)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between border-t border-slate-100 pt-3 text-sm font-bold text-slate-950">
                <span>Total</span>
                <span>{formatKsh(totalAmount)}</span>
              </div>
            </div>
          </form>
        )}
      </main>
    </StoreLayout>
  );
}