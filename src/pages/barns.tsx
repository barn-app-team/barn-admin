import { useListFilters } from "../hooks/useListFilters";
import { PlatformList } from "../components/Platform/List";
import { useBarnsQuery } from "../services/managementApi";
import formatCurrency from "../util/formatCurrency";
import { formatDate } from "../util/formatDate";
const Barns = () => {
  const { filters, requestFilters, change, setPage } = useListFilters();
  const { currentData, isLoading, error, refetch } =
    useBarnsQuery(requestFilters);
  return (
    <PlatformList
      title="Barns"
      data={currentData?.data}
      isLoading={isLoading}
      error={error}
      refetch={refetch}
      filters={filters}
      onFiltersChange={change}
      onPageChange={setPage}
      statuses={["active", "inactive"]}
      types={["public", "private"]}
      amounts
      columns={[
        "Name",
        "Type",
        "Creator",
        "Target",
        "Balance",
        "Status",
        "Created",
      ]}
      detailPath="/barns"
      cells={(barn) => [
        barn.name,
        barn.type,
        barn.creator?.name || "—",
        formatCurrency(barn.target_amount),
        formatCurrency(barn.balance),
        barn.is_closed ? "Closed" : barn.status,
        formatDate(barn.created_at),
      ]}
    />
  );
};
export default Barns;
