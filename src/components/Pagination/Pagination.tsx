"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

interface PaginationProps {
  totalCount: number;
  pageIndex: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  totalCount,
  pageIndex,
  itemsPerPage,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.ceil(totalCount / itemsPerPage);
  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="flex justify-center items-center gap-2">
      <button
        type="button"
        aria-label="صفحه بعدی"
        disabled={pageIndex === totalPages}
        onClick={() => onPageChange(pageIndex + 1)}
        className={`${
          pageIndex === totalPages ? "text-zinc-400" : ""
        } cursor-pointer`}
      >
        <ChevronRightIcon className="w-7 h-7" />
      </button>

      <div className="flex gap-2">
        {pages.reverse().map((p) => (
          <button
            key={p}
            className={`${
              p === pageIndex ? "bg-blue-500 text-white" : "bg-zinc-200"
            } px-4 py-2 border-2 border-zinc-300 rounded-lg hover:bg-blue-400 hover:text-white transition duration-400 cursor-pointer`}
            onClick={() => onPageChange(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        type="button"
        aria-label="صفحه قبل"
        disabled={pageIndex === 1}
        onClick={() => onPageChange(pageIndex - 1)}
        className={`${pageIndex === 1 ? "text-zinc-400" : ""} cursor-pointer`}
      >
        <ChevronLeftIcon className="w-7 h-7" />
      </button>
    </div>
  );
}

export default Pagination;
