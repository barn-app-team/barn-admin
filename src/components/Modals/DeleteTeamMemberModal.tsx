import { Modal } from "@mantine/core";
import React from "react";
import {
  useDeleteTeamMemberMutation,
  useGetTeamMembersQuery,
} from "../../services/teamApi";
import FBButton from "../Utilities/FBButton";
import { notifications } from "@mantine/notifications";

type DeleteTeamMemberModalProps = {
  opened: boolean;
  close: () => void;
  team: Team;
};

const DeleteTeamMemberModal: React.FC<DeleteTeamMemberModalProps> = ({
  opened,
  close,
  team,
}) => {
  const [deleteMember, { isLoading }] = useDeleteTeamMemberMutation();

  const { refetch } = useGetTeamMembersQuery({ page: 1 });

  const deleteHandler = async () => {
    try {
      const res = await deleteMember(team.id).unwrap();

      notifications.show({
        color: "green",
        message: res?.message || "Team member deleted successfully",
      });

      close();
      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message:
          error?.data?.error ||
          "Something went wrong while deleting team member",
      });
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="text-xl text-center font-bold">Delete Team member</h2>

      <p className="text-center my-6">
        Are you sure you want to delete this member? This action is irreversible
      </p>

      <FBButton
        onClick={deleteHandler}
        size="lg"
        className="!w-[-webkit-fill-available] rounded-lg"
        loading={isLoading}
        disabled={team.role.name === "Super Admin"}
      >
        Delete
      </FBButton>
    </Modal>
  );
};

export default DeleteTeamMemberModal;
