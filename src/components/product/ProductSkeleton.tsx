const ProductSkeleton = () => (
  <div className="soft-card overflow-hidden">
    <div className="aspect-[4/4.7] animate-pulse bg-stone-200/70" />
    <div className="space-y-3 p-5">
      <div className="h-3 w-20 animate-pulse rounded-full bg-stone-200/70" />
      <div className="h-7 w-2/3 animate-pulse rounded-full bg-stone-200/70" />
      <div className="h-4 w-full animate-pulse rounded-full bg-stone-200/70" />
      <div className="h-4 w-4/5 animate-pulse rounded-full bg-stone-200/70" />
      <div className="pt-2">
        <div className="h-6 w-24 animate-pulse rounded-full bg-stone-200/70" />
      </div>
    </div>
  </div>
);

export default ProductSkeleton;
