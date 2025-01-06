import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Permissions from "../components/Permissions";
import FBButton from "../components/Utilities/FBButton";
import FBInput from "../components/Utilities/FBInput";
import { useCreateRoleMutation, useGetRolesQuery } from "../services/roleApi";
import { notifications } from "@mantine/notifications";
import FBCard from "../components/Core/FBCard";
import { IconChevronLeft } from "@tabler/icons-react";

const NewRole = () => {
  const navigate = useNavigate();

  const [createRole, { isLoading }] = useCreateRoleMutation();
  const { refetch } = useGetRolesQuery({ page: 1 });

  const [form, setForm] = useState({
    name: "",
    description: "",
    permissions: [] as number[],
  });

  const handleTogglePermission = (permissionId: number) => {
    setForm((prevForm) => ({
      ...prevForm,
      permissions: prevForm.permissions.includes(permissionId)
        ? prevForm.permissions.filter((id) => id !== permissionId)
        : [...prevForm.permissions, permissionId],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.permissions.length === 0) {
      return notifications.show({
        color: "red",
        message: "please select at least one permission",
      });
    }

    try {
      const res = await createRole(form).unwrap();

      notifications.show({
        color: "green",
        message: res?.message || "Role created successfully",
      });

      refetch();
      navigate("/roles");
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "error creating role",
      });
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--phospay-color-one)] capitalize">
          Add new role
        </h1>

        <FBButton
          variant="outline"
          leftIcon={<IconChevronLeft />}
          onClick={() => navigate("/roles")}
        >
          Back
        </FBButton>
      </div>

      <FBCard className="!w-full">
        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid lg:grid-cols-2 gap-10">
            <FBInput
              label="Role Name"
              placeholder="Enter role name"
              value={form.name}
              required
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <FBInput
              label="Role Description"
              placeholder="Enter role description"
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div>
            <Permissions
              selectedPermissions={form.permissions}
              handleTogglePermission={handleTogglePermission}
            />
            <FBButton className="w-full mt-6" type="submit" loading={isLoading}>
              Save
            </FBButton>
          </div>
        </form>
      </FBCard>
    </div>
  );
};

export default NewRole;
