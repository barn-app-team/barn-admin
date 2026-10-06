import { Button } from "@mantine/core";
import { Link } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import { apiError } from "../util/apiError";
import { useListFilters } from "../hooks/useListFilters";
import { PlatformList } from "../components/Platform/List";
import { formatDate } from "../util/formatDate";
import {
  usePlatformUsersQuery,
  useRestorePlatformUserMutation,
} from "../services/managementApi";
import { usePermission } from "../app/hooks";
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
          >
            View details
          </Button>
        )
      }
      cells={(user) => [
        user.full_name,
        user.email,
        user.phone || "—",
        formatDate(user.created_at),
        user.email_verified ? "Yes" : "No",
        user.kyc_verified ? "Yes" : "No",
      ]}
    />
  );
};
export default Users;
