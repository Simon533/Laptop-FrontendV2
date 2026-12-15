import type { Product } from "../../types/product";

export function ProductSpecsGrid({ product }: { product: Product }) {
  return (
    <section
      id="specs"
      className="mt-10 rounded-xl border border-slate-200 bg-white p-6"
    >
      <h2 className="mb-4 text-base font-bold text-slate-900">
        Technical Specifications
      </h2>
      <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-slate-50 p-3">
          <dt className="text-xs text-slate-500">Processor</dt>
          <dd className="mt-1 font-semibold text-slate-900">{product.processor}</dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <dt className="text-xs text-slate-500">Memory &amp; Storage</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {product.ram} GB RAM • {product.storage} GB {product.storageType}
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <dt className="text-xs text-slate-500">Display &amp; Graphics</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {product.screenSize} • {product.graphicsCard}
          </dd>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <dt className="text-xs text-slate-500">Color &amp; OS</dt>
          <dd className="mt-1 font-semibold text-slate-900">
            {product.color} • {product.operatingSystem}
          </dd>
        </div>
      </dl>
    </section>
  );
}