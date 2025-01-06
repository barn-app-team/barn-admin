import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FBButton from "../components/Utilities/FBButton";
import FBInput from "../components/Utilities/FBInput";
import FBSelect from "../components/Utilities/FBSelect";
import { useGetRolesQuery } from "../services/roleApi";
import {
  useGetTeamMembersQuery,
  useInviteTeamMemberMutation,
} from "../services/teamApi";
import { notifications } from "@mantine/notifications";
import { IconChevronLeft } from "@tabler/icons-react";
import FBCard from "../components/Core/FBCard";

const InviteTeamMember = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    role_id: "",
  });

  const [invite, { isLoading: loadingInvite }] = useInviteTeamMemberMutation();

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (role_id: string) => {
    setForm({
      ...form,
      role_id,
    });
  };

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await invite(form).unwrap();
      notifications.show({
        color: "green",
        message: res?.data?.message || "Invite link sent successfully",
      });
      navigate("/teams");
      setForm({
        email: "",
        role_id: "",
      });
      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message:
          error?.data?.error ||
          "Something went wrong while sending invitation link",
      });
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--phospay-color-one)] capitalize">
          Invite team member
        </h1>

        <FBButton
          variant="outline"
          leftIcon={<IconChevronLeft />}
          onClick={() => navigate("/teams")}
        >
          Back
        </FBButton>
      </div>

      <FBCard className="!w-full">
        <form action="" onSubmit={handleInvite}>
          <div className="grid lg:grid-cols-2 gap-10">
            <FBInput
              label="Email"
              type="email"
              name="email"
              placeholder="enter email"
              value={form.email}
              onChange={handleInputChange}
              required
            />
            <FBSelect
              data={roles.map((role) => ({
                label: role.name,
                value: role.id.toString(),
              }))}
              label="Role"
              placeholder="select a role"
              onChange={handleRoleChange}
              value={form.role_id}
              disabled={roles.length === 0 || isLoading || isFetching}
              required
              nothingFound="No roles yet"
            />
          </div>

          <FBButton
            className="w-full mt-6"
            type="submit"
            loading={loadingInvite}
          >
            Send Invite
          </FBButton>
        </form>
      </FBCard>
    </div>
  );
};

export default InviteTeamMember;
