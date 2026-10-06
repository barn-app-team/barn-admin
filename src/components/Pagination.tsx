import { Button } from "@mantine/core";
import type { PaginationMetadata } from "../services/platformTypes";

type PaginationProps = {
  pagination: PaginationMetadata;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  pagination,
  onPageChange,
}: PaginationProps) {
  if (pagination.last_page <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-4"
    >
      <Button
        variant="outline"
        disabled={pagination.current_page <= 1}
        onClick={() => onPageChange(pagination.current_page - 1)}
      >
        Previous
      </Button>
      <span>
        Page {pagination.current_page} of {pagination.last_page}
      </span>
      <Button
        variant="outline"
        disabled={!pagination.has_more}
        onClick={() => onPageChange(pagination.current_page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
