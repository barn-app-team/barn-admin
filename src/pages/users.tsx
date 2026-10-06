import { Button } from "@mantine/core";
import { Link } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import { IconEye, IconRestore } from "@tabler/icons-react";
import { apiError } from "../util/apiError";
import { useListFilters } from "../hooks/useListFilters";
import { PlatformList } from "../components/Platform/List";
import { formatDate } from "../util/formatDate";
import {
  usePlatformUsersQuery,
  useRestorePlatformUserMutation,
} from "../services/managementApi";
import { usePermission } from "../app/hooks";
import StatusBadge from "../components/StatusBadge";
const Users = () => {
  const canEdit = usePermission("edit-users");
  const { filters, requestFilters, change, setPage } = useListFilters();
  const { currentData, isLoading, error, refetch } =
    usePlatformUsersQuery(requestFilters);
  const [restore, { isLoading: restoring }] = useRestorePlatformUserMutation();
  const restoreUser = async (id: string) => {
    try {
      const response = await restore(id).unwrap();
      notifications.show({ color: "green", message: response.message });
    } catch (error) {
      notifications.show({ color: "red", message: apiError(error) });
    }
  };
  return (
    <PlatformList
      title="Users"
      data={currentData?.data}
      isLoading={isLoading}
      error={error}
      refetch={refetch}
      filters={filters}
      onFiltersChange={change}
      onPageChange={setPage}
      statuses={["active", "deleted", "all"]}
      columns={[
        "Name",
        "Email",
        "Phone",
        "Status",
        "Joined",
        "Email verified",
        "KYC verified",
      ]}
      detailPath="/users"
      actions={(user) =>
        user.deleted_at && canEdit ? (
          <Button
            size="xs"
            loading={restoring}
            leftIcon={<IconRestore size={16} aria-hidden="true" />}
            onClick={() => void restoreUser(user.id)}
          >
            Restore user
          </Button>
        ) : (
          <Button
            component={Link}
            to={`/users/${user.id}`}
            variant="subtle"
            size="xs"
            leftIcon={<IconEye size={16} aria-hidden="true" />}
          >
            View details
          </Button>
        )
      }
      cells={(user) => [
        user.full_name,
        user.email,
        user.phone || "—",
        <StatusBadge
          value={user.deleted_at ? "deleted" : "active"}
          label={user.deleted_at ? "Deactivated" : "Active"}
        />,
        formatDate(user.created_at),
        <StatusBadge
          value={user.email_verified ? "verified" : "unverified"}
          label={user.email_verified ? "Verified" : "Not verified"}
        />,
        <StatusBadge
          value={user.kyc_verified ? "verified" : "unverified"}
          label={user.kyc_verified ? "Verified" : "Not verified"}
        />,
      ]}
    />
  );
};
export default Users;
