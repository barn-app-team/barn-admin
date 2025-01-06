import { Modal } from "@mantine/core";
import React from "react";

import img from "../../assets/empty-state-1.png";
import FBButton from "../Utilities/FBButton";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "react-router-dom";
import { useDeleteBusinessMutation } from "../../services/businessApi";

type DeleteBusinessModalProps = {
  opened: boolean;
  close: () => void;
  businessId: string;
};

const DeleteBusinessModal: React.FC<DeleteBusinessModalProps> = ({
  opened,
  close,
  businessId,
}) => {
  const navigate = useNavigate();
  const [deleteBusiness, { isLoading }] = useDeleteBusinessMutation();

  const deleteBusinessHandler = async () => {
    try {
      const res = await deleteBusiness(businessId).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "User deleted successfully",
      });

      navigate("/");
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error deleting user",
      });
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <div className="flex flex-col items-center justify-center mb-8">
        <img src={img} alt="empty-state" className="w-[150px]" />
        <h2 className="font-semibold text-xl text-center">Delete Restaurant</h2>
        <p className="text-center text-[#8C94A6]">
          Are you sure you want to delete this restaurant?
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
          onClick={deleteBusinessHandler}
          loading={isLoading}
        >
          Delete
        </FBButton>
      </div>
    </Modal>
  );
};
export default DeleteBusinessModal;
