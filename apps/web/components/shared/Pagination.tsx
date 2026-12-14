import Link from "next/link";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  previousHref: string | null;
  nextHref: string | null;
};

export default function Pagination({
  currentPage,
  totalPages,
  previousHref,
  nextHref,
}: PaginationProps) {

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center gap-4"
    >
      {previousHref ? (
        <Link
          href={previousHref}
          rel="prev"
          className="underline underline-offset-4"
        >
          Previous
        </Link>
      ) : (
        <span aria-disabled="true" className="opacity-60">
          Previous
        </span>
      )}

      <span aria-current="page">
        Page {currentPage} of {totalPages}
      </span>

      {nextHref ? (
        <Link
          href={nextHref}
          rel="next"
          className="underline underline-offset-4"
        >
          Next
        </Link>
      ) : (
        <span aria-disabled="true" className="opacity-60">
          Next
        </span>
      )}
    </nav>
  );
}