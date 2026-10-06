import { useState } from "react";
import { useParams } from "react-router-dom";
import { Button, TextInput } from "@mantine/core";
import { notifications } from "@mantine/notifications";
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
const PayoutDetails = () => {
  const canManage = usePermission("manage-withdrawals");
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = usePlatformPayoutQuery(id);
  const [approve, { isLoading: approving }] =
    useApprovePlatformPayoutMutation();
  const [reject, { isLoading: rejecting }] = useRejectPlatformPayoutMutation();
  const [reason, setReason] = useState("");
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;
  const payout = data.data;
  const decide = async (approved: boolean) => {
    try {
      const response = await (
        approved ? approve(id) : reject({ id, reason })
      ).unwrap();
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
        ["Provider", payout.provider],
        ["Credited amount", formatCurrency(payout.amount_credited)],
        ["Total amount", formatCurrency(payout.total_amount)],
        ["Charge", formatCurrency(payout.charge)],
        ["Status", payout.status],
        ["Created", formatDate(payout.created_at, true)],
      ]}
    >
      {canManage && payout.status === "pending" && (
        <div className="space-y-4 rounded-xl bg-white p-6">
          <TextInput
            name="rejection_reason"
            autoComplete="off"
            label="Rejection reason (optional)"
            maxLength={500}
            value={reason}
            onChange={(event) => setReason(event.currentTarget.value)}
          />
          <div className="flex gap-4">
            <Button
              loading={approving}
              disabled={rejecting}
              onClick={() => void decide(true)}
            >
              Approve payout
            </Button>
            <Button
              color="red"
              loading={rejecting}
              disabled={approving}
              onClick={() => void decide(false)}
            >
              Reject payout
            </Button>
          </div>
        </div>
      )}
    </Details>
  );
};
export default PayoutDetails;
