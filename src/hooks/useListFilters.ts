import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { ListFilters } from "../services/platformTypes";

const SEARCH_DELAY_MS = 300;

function numberParam(value: string | null): number | undefined {
  if (value === null || value.trim() === "") return undefined;

  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : undefined;
}

function filtersFromParams(params: URLSearchParams): ListFilters {
  const page = numberParam(params.get("page"));

  return {
    page: page && page >= 1 ? page : 1,
    search: params.get("search") || undefined,
    status: params.get("status"),
    type: params.get("type"),
    channel: params.get("channel"),
    provider: params.get("provider"),
    min_amount: numberParam(params.get("min_amount")),
    max_amount: numberParam(params.get("max_amount")),
  };
}

export function useListFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const filters = useMemo(
    () => filtersFromParams(searchParams),
    [searchParams],
  );
  const [debouncedSearch, setDebouncedSearch] = useState(filters.search);

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setDebouncedSearch(filters.search),
      SEARCH_DELAY_MS,
    );
    return () => window.clearTimeout(timeout);
  }, [filters.search]);

  const requestFilters = useMemo(
    () => ({ ...filters, search: debouncedSearch }),
    [debouncedSearch, filters],
  );

  const updateParams = (patch: ListFilters, replace: boolean) => {
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);

        for (const [key, value] of Object.entries(patch)) {
          if (value === undefined || value === null || value === "") {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
        }

        return next;
      },
      { replace },
    );
  };

  const change = (patch: ListFilters) =>
    updateParams({ ...patch, page: 1 }, true);

  const setPage = (page: number) => updateParams({ page }, false);

  return { filters, requestFilters, change, setPage };
}
