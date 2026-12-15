import { useState } from "react"; 
import { useSearchParams } from "react-router";
import { StoreLayout } from "../components/layout/StoreLayout";
import CatalogToolbar from "../components/catalog/CatalogToolbar";
import { FilterSidebar } from "../components/catalog/FilterSidebar";
import { CatalogProductCard } from "../components/catalog/CatalogProductCard";
import { ProductCardSkeleton } from "../components/catalog/ProductCardSkeleton";
import { PaginationBar } from "../components/catalog/PaginationBar";
import { useProductsCatalog } from "../hooks/useProducts";
import { useDebounce } from "../hooks/useDebounce";
import { useCartStore } from "../store/cart.store";

export function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const rawSearch = searchParams.get("q") ?? "";
  const debouncedSearch = useDebounce(rawSearch, 300);

  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const pageSize = 24;
  const brand = searchParams.get("brand") || undefined;
  const ram = searchParams.get("ram") ? Number(searchParams.get("ram")) : undefined;
  const inStock = searchParams.get("inStock") === "true";
  const sort = (searchParams.get("sort") || undefined) as
    | "price_asc"
    | "price_desc"
    | "newest"
    | undefined;

  const updateParam = (key: string, value?: string, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (resetPage) next.set("page", "1");
    setSearchParams(next);
  };

  const { data, isPending, isError, error } = useProductsCatalog({
    page,
    pageSize,
    search: debouncedSearch || undefined,
    brand,
    ram,
    inStock: inStock || undefined,
    sort,
  });

  const items = data?.items ?? [];
  const totalCount = data?.totalCount ?? 0;
  const totalPages = data?.totalPages ?? 1;

  return (
    <StoreLayout
      search={rawSearch}
      onSearchChange={(val) => updateParam("q", val || undefined)}
    >
      <main className="mx-auto max-w-7xl px-4 py-6">
        <h1 className="mb-4 text-lg font-bold text-slate-900">
          Computers &amp; Laptops
        </h1>

        <div className="flex items-start gap-6">
          <FilterSidebar
            brand={brand}
            ram={ram}
            inStock={inStock}
            onBrandChange={(b) => updateParam("brand", b)}
            onRamChange={(r) => updateParam("ram", r ? String(r) : undefined)}
            onInStockChange={(checked) =>
              updateParam("inStock", checked ? "true" : undefined)
            }
            onReset={() => setSearchParams({})}
            mobileOpen={mobileFiltersOpen}
            onCloseMobile={() => setMobileFiltersOpen(false)}
          />

          <div className="min-w-0 flex-1">
            <CatalogToolbar
              totalCount={totalCount}
              page={page}
              pageSize={pageSize}
              sort={sort}
              onSortChange={(s) => updateParam("sort", s || undefined)}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
            />

            {isError && (
              <div className="rounded-lg border border-rose-200 bg-rose-50 p-4 text-xs text-rose-700">
                {error instanceof Error ? error.message : "Failed to load products."}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {isPending
                ? Array.from({ length: 8 }).map((_, idx) => (
                    <ProductCardSkeleton key={idx} />
                  ))
                : items.map((product) => (
                    <CatalogProductCard
                      key={product.id ?? product.serialNumber}
                      product={product}
                      onAddToCart={(p, qty) => addItem(p, qty, true)}
                    />
                  ))}
            </div>

            {!isPending && items.length === 0 && (
              <p className="py-12 text-center text-sm text-slate-500">
                No matching products found.
              </p>
            )}

            <PaginationBar
              page={page}
              totalPages={totalPages}
              onPageChange={(nextPage) =>
                updateParam("page", String(nextPage), false)
              }
            />
          </div>
        </div>
      </main>
    </StoreLayout>
  );
}