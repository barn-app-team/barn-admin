import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button, Modal, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { IconCheck, IconX } from "@tabler/icons-react";
import {
  usePlatformPayoutQuery,
  useApprovePlatformPayoutMutation,
  useRejectPlatformPayoutMutation,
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
const PayoutDetails = () => {
  const canManage = usePermission("manage-withdrawals");
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = usePlatformPayoutQuery(id);
  const [approve, { isLoading: approving }] =
    useApprovePlatformPayoutMutation();
  const [reject, { isLoading: rejecting }] = useRejectPlatformPayoutMutation();
  const [reason, setReason] = useState("");
  const [decision, setDecision] = useState<"approve" | "reject" | null>(null);
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  const payout = data.data;
  const decide = async (approved: boolean) => {
    try {
      const response = await (
        approved ? approve(id) : reject({ id, reason })
      ).unwrap();
      setDecision(null);
      setReason("");
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };
  return (
    <Details
      title="Payout details"
      back="/payouts"
      fields={[
        ["Reference", payout.reference],
        ["User", payout.user?.name],
        ["Email", payout.user?.email],
        ["Phone", payout.user?.phone],
        ["Provider", payout.provider ? formatLabel(payout.provider) : null],
        ["Credited amount", formatCurrency(payout.amount_credited)],
        ["Total amount", formatCurrency(payout.total_amount)],
        ["Charge", formatCurrency(payout.charge)],
        ["Status", <StatusBadge value={payout.status} />],
        ["Created", formatDate(payout.created_at, true)],
      ]}
      actions={
        canManage &&
        payout.status === "pending" && (
          <div className="flex gap-2">
            <Button
              leftIcon={<IconCheck size={16} aria-hidden="true" />}
              onClick={() => setDecision("approve")}
            >
              Approve payout
            </Button>
            <Button
              color="red"
              variant="outline"
              leftIcon={<IconX size={16} aria-hidden="true" />}
              onClick={() => setDecision("reject")}
            >
              Reject payout
            </Button>
          </div>
        )
      }
    >
      <ConfirmationDialog
        opened={decision === "approve"}
        title="Approve payout"
        confirmLabel="Approve payout"
        loading={approving}
        onClose={() => setDecision(null)}
        onConfirm={() => void decide(true)}
      >
        Approve this payout of {formatCurrency(payout.total_amount)}? This will
        update its status and continue payout processing.
      </ConfirmationDialog>

      <Modal
        opened={decision === "reject"}
        onClose={() => setDecision(null)}
        title="Reject payout"
        centered
      >
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            void decide(false);
          }}
        >
          <TextInput
            name="rejection_reason"
            autoComplete="off"
            label="Rejection reason"
            maxLength={500}
            value={reason}
            onChange={(event) => setReason(event.currentTarget.value)}
          />
          <div className="flex justify-end gap-2">
            <Button
              variant="default"
              disabled={rejecting}
              leftIcon={<IconX size={16} aria-hidden="true" />}
              onClick={() => setDecision(null)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              color="red"
              loading={rejecting}
              leftIcon={<IconX size={16} aria-hidden="true" />}
            >
              Reject payout
            </Button>
          </div>
        </form>
      </Modal>
    </Details>
  );
};
export default PayoutDetails;
