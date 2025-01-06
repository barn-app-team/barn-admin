import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FBButton from "../components/Utilities/FBButton";
import FBSelect from "../components/Utilities/FBSelect";
import { useGetRolesQuery } from "../services/roleApi";
import {
  useGetTeamMemberQuery,
  useGetTeamMembersQuery,
  useUpdateTeamMemberMutation,
} from "../services/teamApi";
import Loading from "../components/Loading";
import { StatusStyles } from "../util/statusStyles";
import { notifications } from "@mantine/notifications";
import { IconChevronLeft } from "@tabler/icons-react";
import FBCard from "../components/Core/FBCard";

const TeamMemberDetails = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const member_id = pathname.split("/")[2];

  const [member, setMember] = useState<Team | null>(null);
  const [form, setForm] = useState({
    role_id: "",
  });

  const {
    data: teamMemberData,
    isLoading: loadingMember,
    isFetching: fetchingMember,
  } = useGetTeamMemberQuery(member_id);
  const [update, { isLoading: loadingUpdate }] = useUpdateTeamMemberMutation();

  const { refetch } = useGetTeamMembersQuery({ page: 1 });

  const [roles, setRoles] = useState<Role[]>([]);

  const { data, isLoading, isFetching } = useGetRolesQuery({
    params: "per_page=all",
  });

  useEffect(() => {
    if (data) {
      const filteredRoles = data.data.roles.filter(
        (role: Role) => role.name !== "Super Admin"
      );
      setRoles(filteredRoles);
    }
  }, [data]);

  useEffect(() => {
    if (!teamMemberData) return;
    setMember(teamMemberData.data.team_member);
  }, [teamMemberData]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await update(form).unwrap();

      notifications.show({
        color: "green",
        message: res?.message || "Team member updated successfully",
      });
      navigate("/teams");
      setForm({
        role_id: "",
      });
      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message:
          error?.data?.error ||
          "Something went wrong while updating team member",
      });
    }
  };

  if (loadingMember || fetchingMember || member === null) {
    return <Loading />;
  }

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--phospay-color-one)] capitalize">
          Team Member access
        </h1>

        <FBButton
          variant="outline"
          leftIcon={<IconChevronLeft />}
          onClick={() => navigate("/teams")}
        >
          Back
        </FBButton>
      </div>

      <div>
        <div className="bg-[var(--primary-color)] p-4 rounded-lg text-[white] flex items-center justify-between">
          <div className="flex items-end gap-8">
            <p>{member?.role.name}</p>

            <div className="flex flex-col gap-2">
              <h2 className="text-xl">{member?.member_name}</h2>
              <p className="text-sm text-[whitesmoke]">{member.email}</p>
            </div>
          </div>

          <div
            className={`capitalize rounded-full p-2 w-fit px-4 ${StatusStyles(
              member.status
            )}`}
          >
            {member.status}
          </div>
        </div>
      </div>

      <FBCard className="!w-full">
        <form onSubmit={handleUpdate}>
          <FBSelect
            data={roles.map((role) => ({
              label: role.name,
              value: role.id.toString(),
            }))}
            label="Role"
            placeholder="select a role"
            onChange={(val) => {
              setForm({ ...form, role_id: val! });
            }}
            value={form.role_id}
            disabled={
              roles.length === 0 ||
              isLoading ||
              isFetching ||
              member.role.name === "Super Admin"
            }
            required
            nothingFound="No roles yet"
          />

          <FBButton
            className="w-full mt-6"
            loading={loadingUpdate}
            type="submit"
            disabled={member.role.name === "Super Admin"}
          >
            Update
          </FBButton>
        </form>
      </FBCard>
    </div>
  );
};

export default TeamMemberDetails;
