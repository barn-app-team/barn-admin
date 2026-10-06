import { useParams } from "react-router-dom";
import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import {
  useBarnQuery,
  useToggleBarnStatusMutation,
} from "../services/managementApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import { Details } from "../components/Platform/Details";
import formatCurrency from "../util/formatCurrency";
import { apiError } from "../util/apiError";
import { formatDate } from "../util/formatDate";
import { usePermission } from "../app/hooks";
const BarnDetails = () => {
  const canEdit = usePermission("edit-barns");
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = useBarnQuery(id);
  const [toggle, { isLoading: saving }] = useToggleBarnStatusMutation();
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  const barn = data.data;
  const update = async () => {
    try {
      const response = await toggle(id).unwrap();
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };
  return (
    <Details
      title={barn.name}
      back="/barns"
      fields={[
        ["Type", barn.type],
        ["Status", barn.is_closed ? "Closed" : barn.status],
        ["Creator", barn.creator?.name],
        ["Backup admin", barn.backup_admin?.name],
        ["Target", formatCurrency(barn.target_amount)],
        ["Balance", formatCurrency(barn.balance)],
        ["Contributions", formatCurrency(barn.total_contributions)],
        ["Contributors", barn.contributors_count],
        ["Beneficiary type", barn.beneficiary_type],
        ["Description", barn.description],
        ["Created", formatDate(barn.created_at, true)],
        ["End date", barn.end_date ? formatDate(barn.end_date) : "—"],
      ]}
    >
      {canEdit && (
        <Button
          loading={saving}
          disabled={barn.is_closed}
          onClick={() => void update()}
        >
          {barn.status === "active" ? "Deactivate barn" : "Activate barn"}
        </Button>
      )}
      <h2 className="font-bold">Contributions</h2>
      <div className="rounded-xl bg-white p-4">
        {barn.contributions.length ? (
          barn.contributions.map((contribution) => (
            <div
              key={contribution.id}
              className="flex justify-between border-b py-3"
            >
              <span>
                {contribution.is_anonymous
                  ? "Anonymous"
                  : contribution.user?.name || "Unknown user"}
              </span>
              <span>{formatCurrency(contribution.amount)}</span>
            </div>
          ))
        ) : (
          <p>No contributions yet</p>
        )}
      </div>
    </Details>
  );
};
export default BarnDetails;
