import { Divider, Modal } from "@mantine/core";
import React, { useState } from "react";
import FBButton from "../Utilities/FBButton";
import FBSelect from "../Utilities/FBSelect";
import {
  useGetTeamMembersQuery,
  useUpdateTeamMemberStatusMutation,
} from "../../services/teamApi";
import { notifications } from "@mantine/notifications";

type TeamMemberStatusModalProps = {
  opened: boolean;
  close: () => void;
  team: Team;
};

const TeamMemberStatusModal: React.FC<TeamMemberStatusModalProps> = ({
  opened,
  close,
  team,
}) => {
  const [teamMemberStatus, setTeamMemberStatus] = useState<string>(team.status);
  const [updateTeamMemberStatus, { isLoading }] =
    useUpdateTeamMemberStatusMutation();

  const { refetch } = useGetTeamMembersQuery({ page: 1 });

  const submitHandler = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const res = await updateTeamMemberStatus({
        data: { status: teamMemberStatus },
        id: team.id,
      }).unwrap();

      notifications.show({
        color: "green",
        message:
          res?.data?.message || "Team member status updated successfully",
      });

      close();
      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message:
          error?.data?.error ||
          "Something went wrong while updating the team member status",
      });
    }
  };

  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="font-bold text-xl text-center">
        Update Team Member Status
      </h2>

      <form className="mt-4 space-y-4" onSubmit={submitHandler}>
        <FBSelect
          data={["Active", "Inactive"]}
          label="Team member Status"
          placeholder="select team member status"
          value={
            teamMemberStatus?.charAt(0).toUpperCase() +
            teamMemberStatus?.slice(1).toLowerCase()
          }
          onChange={(value) =>
            setTeamMemberStatus(value?.toLocaleLowerCase() as string)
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
            disabled={team.role.name === "Super Admin"}
          >
            Update
          </FBButton>
        </div>
      </form>
    </Modal>
  );
};

export default TeamMemberStatusModal;
