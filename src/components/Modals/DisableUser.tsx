import { Modal } from "@mantine/core";
import React from "react";

import img from "../../assets/ban.png";
import FBButton from "../Utilities/FBButton";
import {
  useDisableUserMutation,
  useEnableUserMutation,
} from "../../services/userApi";
import { notifications } from "@mantine/notifications";

type DisableUserModalProps = {
  opened: boolean;
  close: () => void;
  userId: string;
  refetch: () => void;
  isDisabled: number;
};

const DisableUserModal: React.FC<DisableUserModalProps> = ({
  opened,
  close,
  userId,
  refetch,
  isDisabled,
}) => {
  const [disableUser, { isLoading }] = useDisableUserMutation();
  const [enableUser, { isLoading: loadingEnable }] = useEnableUserMutation();

  const disableUserHandler = async () => {
    try {
      const res = await disableUser(userId).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "User disabled successfully",
      });

      refetch();
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error disabling user",
      });
    }
  };

  const enableUserHandler = async () => {
    try {
      const res = await enableUser(userId).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "User enabled successfully",
      });

      refetch();
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error enabling user",
      });
    }
  };

  const handler = () => {
    if (isDisabled === 1) {
      enableUserHandler();
    } else {
      disableUserHandler();
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <div className="flex flex-col items-center justify-center mb-8">
        <img src={img} alt="empty-state" className="w-[150px]" />
        <h2 className="font-semibold text-xl text-center">
          {isDisabled === 1 ? "Enable" : "Disable"} User
        </h2>
        <p className="text-center text-[#8C94A6]">
          Are you sure you want to {isDisabled === 1 ? "enable" : "disable"}{" "}
          this user ?
        </p>
      </div>
      <div className="w-full flex items-center gap-8 pb-2">
        <FBButton
          variant="outline"
          size="lg"
          className="!w-[-webkit-fill-available] rounded-lg"
          onClick={close}
        >
          Back
        </FBButton>
        <FBButton
          size="lg"
          className="!w-[-webkit-fill-available] rounded-lg"
          onClick={handler}
          loading={isLoading || loadingEnable}
        >
          {isDisabled === 1 ? "Enable" : "Disable"}
        </FBButton>
      </div>
    </Modal>
  );
};
export default DisableUserModal;
