import { Button } from "@mantine/core";
import { IconEye } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { ListFilters, PageData } from "../../services/platformTypes";
import DataTable from "../DataTable";
import Loading from "../Loading";
import PageHeader from "../PageHeader";
import Pagination from "../Pagination";
import ListFiltersBar from "./ListFilters";
import { QueryError } from "./QueryError";

type PlatformListProps<T extends { id: string }> = {
  title: string;
  data?: PageData<T>;
  isLoading: boolean;
  error: unknown;
  refetch: () => unknown;
  filters: ListFilters;
  onFiltersChange: (patch: ListFilters) => void;
  onPageChange: (page: number) => void;
  columns: readonly string[];
  cells: (item: T) => readonly ReactNode[];
  detailPath: string;
  statuses?: readonly string[];
  types?: readonly string[];
  channels?: readonly string[];
  amounts?: boolean;
  actions?: (item: T) => ReactNode;
};

export function PlatformList<T extends { id: string }>({
  title,
  data,
  isLoading,
  error,
  refetch,
  filters,
  onFiltersChange,
  onPageChange,
  columns,
  cells,
  detailPath,
  statuses = [],
  types = [],
  channels = [],
  amounts = false,
  actions,
}: PlatformListProps<T>) {
  if (error) return <QueryError error={error} retry={refetch} />;
  if (isLoading || !data) return <Loading />;

  const pagination = data.pagination;
  return (
    <div className="space-y-6">
      <PageHeader title={title} />
      <ListFiltersBar
        resourceName={title}
        filters={filters}
        onChange={onFiltersChange}
        statuses={statuses}
        types={types}
        channels={channels}
        showAmounts={amounts}
      />
      <p className="text-sm text-gray-500">
        {pagination.total.toLocaleString("en-NG")} result
        {pagination.total === 1 ? "" : "s"}
      </p>
      <DataTable
        label={title}
        headers={[...columns, "Actions"]}
        rows={data.items.map((item) => (
          <tr key={item.id}>
            {cells(item).map((cell, index) => (
              <td key={columns[index]}>{cell}</td>
            ))}
            <td>
              {actions ? (
                actions(item)
              ) : (
                <Button
                  component={Link}
                  to={`${detailPath}/${item.id}`}
                  variant="subtle"
                  size="xs"
                  leftIcon={<IconEye size={16} aria-hidden="true" />}
                >
                  View details
                </Button>
              )}
            </td>
          </tr>
        ))}
      />
      <Pagination pagination={pagination} onPageChange={onPageChange} />
    </div>
  );
}
