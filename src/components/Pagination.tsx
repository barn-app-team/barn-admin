import { Button } from "@mantine/core";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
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
        leftIcon={<IconChevronLeft size={16} aria-hidden="true" />}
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
        rightIcon={<IconChevronRight size={16} aria-hidden="true" />}
        disabled={!pagination.has_more}
        onClick={() => onPageChange(pagination.current_page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
