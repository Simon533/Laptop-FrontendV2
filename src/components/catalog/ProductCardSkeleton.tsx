export function ProductCardSkeleton() {
  return (
    <div className="animate-pulse rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-4 aspect-[4/3] rounded-lg bg-slate-100" />
      <div className="h-4 w-4/5 rounded bg-slate-100" />
      <div className="mt-2 h-3 w-1/3 rounded bg-slate-100" />
      <div className="mt-4 h-4 w-2/5 rounded bg-slate-100" />
      <div className="mt-3 flex gap-2">
        <div className="h-9 w-20 rounded-md bg-slate-100" />
        <div className="h-9 flex-1 rounded-md bg-slate-100" />
      </div>
    </div>
  );
}