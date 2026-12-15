import { Link, useNavigate, useParams } from "react-router";
import { StoreLayout } from "../components/layout/StoreLayout";
import { ProductBreadcrumb } from "../components/product-detail/ProductBreadcrumb";
import { ProductGallery } from "../components/product-detail/ProductGallery";
import { ProductBuyBox } from "../components/product-detail/ProductBuyBox";
import { ProductDeliveryBox } from "../components/product-detail/ProductDeliveryBox";
import { ProductSpecsGrid } from "../components/product-detail/ProductSpecsGrid";
import { useProductDetail } from "../hooks/useProducts";
import { useCartStore } from "../store/cart.store";

export function ProductDetailPage() {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const addItem = useCartStore((s) => s.addItem);

  const { data: product, isPending, isError, error } = useProductDetail(productId);

  return (
    <StoreLayout>
      <main className="mx-auto max-w-6xl px-4 py-6">
        {isPending && (
          <p className="py-12 text-sm text-slate-500">Loading product...</p>
        )}

        {isError && (
          <div className="space-y-3 py-12">
            <p className="text-sm text-rose-600">
              {error instanceof Error ? error.message : "Could not load product."}
            </p>
            <Link to="/" className="text-xs font-semibold text-[#14286b] underline">
              Back to catalog
            </Link>
          </div>
        )}

        {product && (
          <>
            <ProductBreadcrumb product={product} />

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ProductGallery product={product} />
              </div>

              <div className="lg:col-span-6">
                <ProductBuyBox
                  product={product}
                  onAddToCart={(qty) => addItem(product, qty, true)}
                  onBuyNow={(qty) => {
                    addItem(product, qty, false);
                    navigate("/checkout");
                  }}
                />
                <ProductDeliveryBox product={product} />
              </div>
            </div>

            <ProductSpecsGrid product={product} />
          </>
        )}
      </main>
    </StoreLayout>
  );
}