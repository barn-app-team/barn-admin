import { useParams } from "react-router-dom";
import { usePlatformTransactionQuery } from "../services/managementApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import { Details } from "../components/Platform/Details";
import formatCurrency from "../util/formatCurrency";
import { formatDate } from "../util/formatDate";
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
        ["ID", transaction.id],
        ["User", transaction.user?.name],
        ["Email", transaction.user?.email],
        ["Barn", transaction.barn?.name],
        ["Type", transaction.type],
        ["Channel", transaction.channel],
        ["Amount", formatCurrency(transaction.amount)],
        ["Status", transaction.status],
        ["Description", transaction.description],
        ["Created", formatDate(transaction.created_at, true)],
      ]}
    />
  );
};
export default TransactionDetails;
