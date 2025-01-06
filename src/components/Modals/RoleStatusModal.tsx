import { Divider, Modal } from "@mantine/core";
import React, { useState } from "react";
import {
  useGetRolesQuery,
  useUpdateRoleStatusMutation,
} from "../../services/roleApi";
import FBButton from "../Utilities/FBButton";
import FBSelect from "../Utilities/FBSelect";
import { notifications } from "@mantine/notifications";

type RoleStatusModalProps = {
  opened: boolean;
  close: () => void;
  role: Role;
};

const RoleStatusModal: React.FC<RoleStatusModalProps> = ({
  opened,
  close,
  role,
}) => {
  const [roleStatus, setRoleStatus] = useState<string>(role.status);
  const [updateRoleStatus, { isLoading }] = useUpdateRoleStatusMutation();

  const { refetch } = useGetRolesQuery({ page: 1 });

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const res = await updateRoleStatus({
        data: { status: roleStatus },
        id: role.id,
      }).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "Role Status updated successfully",
      });

      close();
      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error updating role status",
      });
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="font-semibold text-xl text-center">Update Role Status</h2>

      <form className="mt-4 space-y-4" onSubmit={submitHandler}>
        <FBSelect
          data={["Active", "Inactive"]}
          label="Role Status"
          placeholder="select role status"
          value={
            roleStatus?.charAt(0).toUpperCase() +
            roleStatus?.slice(1).toLowerCase()
          }
          onChange={(value) =>
            setRoleStatus(value?.toLocaleLowerCase() as string)
          }
          dropdownPosition="bottom"
        />

        <Divider className="my-6" />

        <div className="pb-2">
          <FBButton
            type="submit"
            size="lg"
            className="!w-[-webkit-fill-available] rounded-lg"
            loading={isLoading}
          >
            Update
          </FBButton>
        </div>
      </form>
    </Modal>
  );
};

export default RoleStatusModal;
