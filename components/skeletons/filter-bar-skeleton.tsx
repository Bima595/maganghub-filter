import { Skeleton } from "@/components/ui/skeleton"

export function FilterBarSkeleton() {
  return (
    <div className="mb-8 space-y-4">
      {/* Search Field Skeleton */}
      <div>
        <Skeleton className="h-4 w-48 mb-2" />
        <Skeleton className="h-10 w-full" />
      </div>

      {/* Filter Dropdowns Skeleton */}
      <div className="flex gap-4 items-end flex-wrap">
        <div className="flex-1 min-w-[200px]">
          <Skeleton className="h-4 w-32 mb-2" />
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="flex-1 min-w-[200px]">
          <Skeleton className="h-4 w-32 mb-2" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    </div>
  )
}

