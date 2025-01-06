import { Divider, Modal } from "@mantine/core";
import React, { useState } from "react";
import FBButton from "../Utilities/FBButton";
import FBInput from "../Utilities/FBInput";
import { useEditUserMutation } from "../../services/userApi";
import { notifications } from "@mantine/notifications";

type EditUserModalProps = {
  opened: boolean;
  close: () => void;
  refetch: () => void;
  data: any;
  user_id: string;
};

const EditUserModal: React.FC<EditUserModalProps> = ({
  opened,
  close,
  data,
  refetch,
  user_id,
}) => {
  const [editUser, { isLoading }] = useEditUserMutation();
  const [form, setForm] = useState({
    email: data.email || "",
    phone: data.phone || "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await editUser({ data: form, id: user_id }).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "user edited successfully",
      });
      refetch();
      close();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error editing user",
      });
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="font-semibold text-xl text-center">Edit user</h2>

      <form className="mt-4 space-y-6" onSubmit={handleSubmit}>
        <FBInput
          label="Email"
          placeholder="Enter email"
          type="email"
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
          }}
        />
        <FBInput
          label="Phone"
          placeholder="Enter phone"
          value={form.phone}
          onChange={(e) => {
            setForm({ ...form, phone: e.target.value });
          }}
        />

        <Divider className="my-6" />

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
            type="submit"
            size="lg"
            loading={isLoading}
            className="!w-[-webkit-fill-available] rounded-lg"
          >
            Update
          </FBButton>
        </div>
      </form>
    </Modal>
  );
};

export default EditUserModal;
