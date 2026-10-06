import { useListFilters } from "../hooks/useListFilters";
import { PlatformList } from "../components/Platform/List";
import { useTransactionsQuery } from "../services/managementApi";
import formatCurrency from "../util/formatCurrency";
import { formatDate } from "../util/formatDate";
import StatusBadge from "../components/StatusBadge";
import { formatLabel } from "../util/formatLabel";
const Transactions = () => {
  const { filters, requestFilters, change, setPage } = useListFilters();
  const { currentData, isLoading, error, refetch } =
    useTransactionsQuery(requestFilters);
  return (
    <PlatformList
      title="Transactions"
      data={currentData?.data}
      isLoading={isLoading}
      error={error}
      refetch={refetch}
      filters={filters}
      onFiltersChange={change}
      onPageChange={setPage}
      statuses={["completed", "pending", "failed", "reversed"]}
      types={["credit", "debit"]}
      channels={[
        "wallet",
        "checkout",
        "bank",
        "pot",
        "transfer",
        "platform_tip",
      ]}
      amounts
      columns={["User", "Channel", "Type", "Amount", "Barn", "Date", "Status"]}
      detailPath="/transactions"
      cells={(transaction) => [
        transaction.user?.name || "—",
        transaction.channel ? formatLabel(transaction.channel) : "—",
        <StatusBadge value={transaction.type} />,
        formatCurrency(transaction.amount),
        transaction.barn?.name || "—",
        formatDate(transaction.created_at),
        <StatusBadge value={transaction.status} />,
      ]}
    />
  );
};
export default Transactions;
