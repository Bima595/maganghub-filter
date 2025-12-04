"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface PaginationProps {
  currentPage: number
  lastPage: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, lastPage, onPageChange }: PaginationProps) {
  // Don't render if only one page
  if (lastPage <= 1) return null

  const getPageNumbers = () => {
    const pages: (number | string)[] = []
    const maxVisible = 5

    if (lastPage <= maxVisible) {
      for (let i = 1; i <= lastPage; i++) {
        pages.push(i)
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i)
        }
        pages.push("...")
        pages.push(lastPage)
      } else if (currentPage >= lastPage - 2) {
        pages.push(1)
        pages.push("...")
        for (let i = lastPage - 4; i <= lastPage; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        pages.push("...")
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i)
        }
        pages.push("...")
        pages.push(lastPage)
      }
    }

    return pages
  }

  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2 mt-8 flex-wrap">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="text-xs sm:text-sm"
      >
        <span className="hidden sm:inline">Previous</span>
        <span className="sm:hidden">Prev</span>
      </Button>

      {/* Desktop: Show all page numbers */}
      <div className="hidden sm:flex items-center gap-1 sm:gap-2">
        {getPageNumbers().map((page, index) => {
          if (page === "...") {
            return (
              <span key={`ellipsis-${index}`} className="px-1 sm:px-2 text-xs sm:text-sm">
                ...
              </span>
            )
          }

          return (
            <Button
              key={page}
              variant={currentPage === page ? "default" : "outline"}
              size="sm"
              onClick={() => onPageChange(page as number)}
              className={cn(
                "text-xs sm:text-sm min-w-8 sm:min-w-10",
                currentPage === page && "bg-primary text-primary-foreground"
              )}
            >
              {page}
            </Button>
          )
        })}
      </div>

      {/* Mobile: Show only current page and ellipsis */}
      <div className="flex sm:hidden items-center gap-1">
        {currentPage > 2 && (
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(1)}
              className="text-xs min-w-8"
            >
              1
            </Button>
            {currentPage > 3 && (
              <span className="px-1 text-xs">...</span>
            )}
          </>
        )}
        <Button
          variant="default"
          size="sm"
          className="text-xs min-w-8 bg-primary text-primary-foreground"
        >
          {currentPage}
        </Button>
        {currentPage < lastPage - 1 && (
          <>
            {currentPage < lastPage - 2 && (
              <span className="px-1 text-xs">...</span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(lastPage)}
              className="text-xs min-w-8"
            >
              {lastPage}
            </Button>
          </>
        )}
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === lastPage}
        className="text-xs sm:text-sm"
      >
        <span className="hidden sm:inline">Next</span>
        <span className="sm:hidden">Next</span>
      </Button>
    </div>
  )
}

