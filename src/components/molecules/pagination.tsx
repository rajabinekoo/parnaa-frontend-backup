// components/PaginationComponent.tsx
'use client'

import React from 'react'
import { twMerge } from 'tailwind-merge'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import { useDictionary } from '@/hooks/use-dictionary'

interface PaginationProps {
  totalPages: number
  siblingCount?: number
}

const getPageNumbers = (
  currentPage: number,
  totalPages: number,
  siblingCount: number
): (number | 'DOTS')[] => {
  const totalNumbers = 3 + 2 * siblingCount
  const totalBlocks = totalNumbers + 2

  if (totalPages > totalBlocks) {
    const startPage = Math.max(2, currentPage - siblingCount)
    const endPage = Math.min(totalPages - 1, currentPage + siblingCount)

    let pages: (number | 'DOTS')[] = [1]

    if (startPage > 2) {
      pages.push('DOTS')
    }

    for (let i = startPage; i <= endPage; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i)
      }
    }

    if (endPage < totalPages - 1) {
      pages.push('DOTS')
    }

    if (totalPages > 1) {
      pages.push(totalPages)
    }

    return pages
  } else {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }
}

export const Pagination: React.FC<PaginationProps> = ({
  totalPages,
  siblingCount = 1,
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { dictionary } = useDictionary()

  const currentPage = Number(searchParams.get('page')) || 1

  const pageNumbersToShow = getPageNumbers(
    currentPage,
    totalPages,
    siblingCount
  )

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', pageNumber.toString())
    return `${pathname}?${params.toString()}`
  }

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      router.replace(createPageURL(newPage), { scroll: false })
    }
  }

  return (
    <div className="flex justify-center space-x-1 sm:space-x-2 p-2 sm:p-4 dir-ltr">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={twMerge(
          'px-2 py-1 sm:px-3 sm:py-1 border border-gray-500 rounded disabled:opacity-50 text-sm',
          'transition-colors hover:bg-gray-200 cursor-pointer disabled:cursor-not-allowed text-gray-700'
        )}
      >
        {dictionary.auxiliary.prev}
      </button>

      {pageNumbersToShow.map((page, index) => {
        if (page === 'DOTS') {
          return (
            <span
              key={`dots-${index}`}
              className="px-1 sm:px-3 py-1 text-sm font-semibold"
            >
              ...
            </span>
          )
        }

        return (
          <button
            key={page}
            onClick={() => handlePageChange(page as number)}
            className={twMerge(
              'px-2 pb-1 pt-2 sm:px-3 border rounded transition-colors',
              'text-gray-700 border-gray-500 text-sm cursor-pointer',
              currentPage === page
                ? 'bg-gray-500 text-white font-bold'
                : 'hover:bg-gray-200',
              page !== 1 && page !== totalPages && page !== currentPage
                ? 'hidden sm:block'
                : ''
            )}
          >
            {page}
          </button>
        )
      })}

      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={twMerge(
          'px-2 py-1 sm:px-3 sm:py-1 border rounded disabled:opacity-50 text-sm',
          'transition-colors hover:bg-gray-200 cursor-pointer text-gray-700 border-gray-500'
        )}
      >
        {dictionary.auxiliary.next}
      </button>
    </div>
  )
}
