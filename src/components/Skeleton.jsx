export function Skeleton({ className = "" }) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-ink-200/60 ${className}`}
    />
  );
}

export function CategorySkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aspect-3/4 rounded-3xl bg-ink-100 animate-pulse p-5 flex flex-col justify-end items-center gap-3">
          <div className="h-14 w-14 rounded-2xl bg-ink-200/80" />
          <div className="h-5 w-24 rounded-md bg-ink-200/80" />
          <div className="h-3 w-16 rounded-md bg-ink-200/60" />
        </div>
      ))}
    </div>
  );
}

export function ProductGridSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-3xl border border-ink-200 bg-white p-4 shadow-card animate-pulse space-y-4">
          <div className="aspect-4/3 rounded-2xl bg-ink-100" />
          <div className="h-5 w-3/4 rounded bg-ink-200" />
          <div className="h-4 w-full rounded bg-ink-100" />
          <div className="flex justify-between items-center pt-2">
            <div className="h-5 w-16 rounded bg-ink-200" />
            <div className="h-8 w-24 rounded-full bg-scorch-200/50" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function LocationSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="rounded-3xl border border-ink-200 bg-white overflow-hidden animate-pulse space-y-4 p-4">
          <div className="h-40 rounded-2xl bg-ink-100" />
          <div className="h-5 w-2/3 rounded bg-ink-200" />
          <div className="h-4 w-full rounded bg-ink-100" />
          <div className="h-4 w-1/2 rounded bg-ink-100" />
        </div>
      ))}
    </div>
  );
}
