import { useParams } from "react-router-dom";
import { usePlatformTransactionQuery } from "../services/managementApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import { Details } from "../components/Platform/Details";
import formatCurrency from "../util/formatCurrency";
import { formatDate } from "../util/formatDate";
import StatusBadge from "../components/StatusBadge";
import { formatLabel } from "../util/formatLabel";
const TransactionDetails = () => {
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = usePlatformTransactionQuery(id);
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  const transaction = data.data;
  return (
    <Details
      title="Transaction details"
      back="/transactions"
      fields={[
        ["Transaction ID", <code>{transaction.id}</code>],
        ["User", transaction.user?.name],
        ["Email", transaction.user?.email],
        ["Barn", transaction.barn?.name],
        ["Type", <StatusBadge value={transaction.type} />],
        [
          "Channel",
          transaction.channel ? formatLabel(transaction.channel) : null,
        ],
        ["Amount", formatCurrency(transaction.amount)],
        ["Status", <StatusBadge value={transaction.status} />],
        ["Description", transaction.description, true],
        ["Created", formatDate(transaction.created_at, true)],
      ]}
    />
  );
};
export default TransactionDetails;
