import { useParams } from "react-router-dom";
import { useState } from "react";
import { Button } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconPlayerPause, IconPlayerPlay } from "@tabler/icons-react";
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
import ConfirmationDialog from "../components/ConfirmationDialog";
import StatusBadge from "../components/StatusBadge";
import { formatLabel } from "../util/formatLabel";
import DataTable from "../components/DataTable";
const BarnDetails = () => {
  const canEdit = usePermission("edit-barns");
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = useBarnQuery(id);
  const [toggle, { isLoading: saving }] = useToggleBarnStatusMutation();
  const [confirming, setConfirming] = useState(false);
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  const barn = data.data;
  const update = async () => {
    try {
      const response = await toggle(id).unwrap();
      setConfirming(false);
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
        ["Type", formatLabel(barn.type)],
        [
          "Status",
          <StatusBadge value={barn.is_closed ? "closed" : barn.status} />,
        ],
        ["Creator", barn.creator?.name],
        ["Backup admin", barn.backup_admin?.name],
        ["Target", formatCurrency(barn.target_amount)],
        ["Balance", formatCurrency(barn.balance)],
        ["Contributions", formatCurrency(barn.total_contributions)],
        ["Contributors", barn.contributors_count],
        ["Beneficiary type", formatLabel(barn.beneficiary_type)],
        ["Description", barn.description, true],
        ["Created", formatDate(barn.created_at, true)],
        ["End date", barn.end_date ? formatDate(barn.end_date) : "—"],
      ]}
      actions={
        canEdit && (
          <Button
            disabled={barn.is_closed}
            leftIcon={
              barn.status === "active" ? (
                <IconPlayerPause size={16} aria-hidden="true" />
              ) : (
                <IconPlayerPlay size={16} aria-hidden="true" />
              )
            }
            onClick={() => setConfirming(true)}
          >
            {barn.status === "active" ? "Deactivate barn" : "Activate barn"}
          </Button>
        )
      }
    >
      <ConfirmationDialog
        opened={confirming}
        title={barn.status === "active" ? "Deactivate barn" : "Activate barn"}
        confirmLabel={
          barn.status === "active" ? "Deactivate barn" : "Activate barn"
        }
        confirmColor={barn.status === "active" ? "red" : undefined}
        confirmIcon={
          barn.status === "active" ? (
            <IconPlayerPause size={16} aria-hidden="true" />
          ) : (
            <IconPlayerPlay size={16} aria-hidden="true" />
          )
        }
        loading={saving}
        onClose={() => setConfirming(false)}
        onConfirm={() => void update()}
      >
        {barn.status === "active"
          ? "Deactivate this barn? Contributions may be interrupted."
          : "Activate this barn and make it available again?"}
      </ConfirmationDialog>
      <h2 className="font-bold">Contributions</h2>
      <DataTable
        label="Contributions"
        headers={["Contributor", "Email", "Amount", "Date"]}
        emptyMessage="No contributions yet"
        rows={barn.contributions.map((contribution) => (
          <tr key={contribution.id}>
            <td className="font-medium">
              {contribution.is_anonymous
                ? "Anonymous"
                : contribution.user?.name || "Unknown user"}
            </td>
            <td>
              {contribution.is_anonymous
                ? "—"
                : contribution.user?.email || "—"}
            </td>
            <td>{formatCurrency(contribution.amount)}</td>
            <td>{formatDate(contribution.created_at, true)}</td>
          </tr>
        ))}
      />
    </Details>
  );
};
export default BarnDetails;
