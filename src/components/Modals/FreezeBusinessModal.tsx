import { Modal } from "@mantine/core";
import React from "react";

import img from "../../assets/ban.png";
import FBButton from "../Utilities/FBButton";

import { notifications } from "@mantine/notifications";
import {
  useDisableBusinessMutation,
  useEnableBusinessMutation,
} from "../../services/businessApi";

type FreezeBusinessModalProps = {
  opened: boolean;
  close: () => void;
  businessId: string;
  refetch: () => void;
  isDeactivated: number;
};

const FreezeBusinessModal: React.FC<FreezeBusinessModalProps> = ({
  opened,
  close,
  businessId,
  refetch,
  isDeactivated,
}) => {
  const [disableBusiness, { isLoading }] = useDisableBusinessMutation();
  const [enableBusiness, { isLoading: loadingEnable }] =
    useEnableBusinessMutation();

  const disableBusinessHandler = async () => {
    try {
      const res = await disableBusiness(businessId).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "Business disabled successfully",
      });

      refetch();
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error disabling business",
      });
    }
  };

  const enableBusinessHandler = async () => {
    try {
      const res = await enableBusiness(businessId).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "Business enabled successfully",
      });

      refetch();
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error enabling business",
      });
    }
  };

  const handler = () => {
    if (isDeactivated === 1) {
      enableBusinessHandler();
    } else {
      disableBusinessHandler();
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <div className="flex flex-col items-center justify-center mb-8">
        <img src={img} alt="empty-state" className="w-[150px]" />
        <h2 className="font-semibold text-xl text-center">
          {isDeactivated === 1 ? "Activate" : "Deactivate"} Business
        </h2>
        <p className="text-center text-[#8C94A6]">
          Are you sure you want to{" "}
          {isDeactivated === 1 ? "activate" : "deactivate"} this business?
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
          {isDeactivated === 1 ? "Activate" : "Deactivate"}
        </FBButton>
      </div>
    </Modal>
  );
};
export default FreezeBusinessModal;
