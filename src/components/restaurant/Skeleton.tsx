export function MenuSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-2xl bg-white p-3 md:p-4"
          style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}
        >
          <div
            className="h-20 w-20 shrink-0 animate-pulse rounded-xl"
            style={{ backgroundColor: '#e8ddd3' }}
          />
          <div className="min-w-0 flex-1 space-y-2">
            <div
              className="h-4 w-3/4 animate-pulse rounded"
              style={{ backgroundColor: '#e8ddd3' }}
            />
            <div
              className="h-3 w-1/2 animate-pulse rounded"
              style={{ backgroundColor: '#f0e8df' }}
            />
            <div
              className="h-3 w-full animate-pulse rounded"
              style={{ backgroundColor: '#f0e8df' }}
            />
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <div
              className="h-5 w-12 animate-pulse rounded"
              style={{ backgroundColor: '#e8ddd3' }}
            />
            <div
              className="h-8 w-8 animate-pulse rounded-full"
              style={{ backgroundColor: '#e8ddd3' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DishCardSkeleton() {
  return (
    <div className="min-w-[260px] md:min-w-0">
      <div
        className="overflow-hidden rounded-2xl"
        style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.08)' }}
      >
        <div
          className="aspect-[4/3] w-full animate-pulse"
          style={{ backgroundColor: '#e8ddd3' }}
        />
        <div className="space-y-2 p-4">
          <div
            className="h-4 w-3/4 animate-pulse rounded"
            style={{ backgroundColor: '#e8ddd3' }}
          />
          <div
            className="h-3 w-1/2 animate-pulse rounded"
            style={{ backgroundColor: '#f0e8df' }}
          />
          <div
            className="h-3 w-full animate-pulse rounded"
            style={{ backgroundColor: '#f0e8df' }}
          />
          <div className="flex items-center justify-between pt-1">
            <div
              className="h-5 w-14 animate-pulse rounded"
              style={{ backgroundColor: '#e8ddd3' }}
            />
            <div
              className="h-8 w-20 animate-pulse rounded-[999px]"
              style={{ backgroundColor: '#e8ddd3' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
