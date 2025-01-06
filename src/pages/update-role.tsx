import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Permissions from "../components/Permissions";
import FBButton from "../components/Utilities/FBButton";
import FBInput from "../components/Utilities/FBInput";
import {
  useUpdateRoleMutation,
  useGetRoleQuery,
  useGetRolesQuery,
} from "../services/roleApi";
import Loading from "../components/Loading";
import { IconChevronLeft } from "@tabler/icons-react";
import { notifications } from "@mantine/notifications";

const UpdateRole = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const role_id = pathname.split("/")[2];

  const {
    data,
    isLoading: loadingRole,
    isFetching: fetchingRole,
  } = useGetRoleQuery(role_id);
  const [updateRole, { isLoading }] = useUpdateRoleMutation();

  const { refetch } = useGetRolesQuery({ params: "per_page=all" });

  const [form, setForm] = useState({
    name: "",
    description: "",
    permissions: [] as number[],
  });

  useEffect(() => {
    if (!data) return;

    setForm({
      name: data.data.role.name,
      description: data.data.role.description,
      permissions: data.data.role.permissions.map((perm: any) => perm.id),
    });
  }, [data]);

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
      const res = await updateRole({ data: form, id: role_id }).unwrap();
      notifications.show({
        color: "green",
        message: res?.message || "Role updated successfully",
      });
      refetch();
      navigate("/roles");
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "error updating role",
      });
    }
  };

  if (loadingRole || fetchingRole) {
    return <Loading />;
  }

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--phospay-color-one)] capitalize">
          Update Role
        </h1>
        <FBButton
          variant="outline"
          leftIcon={<IconChevronLeft />}
          onClick={() => navigate("/roles")}
        >
          Back
        </FBButton>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="border p-4 grid lg:grid-cols-2 gap-10 rounded-lg">
          <FBInput
            label="Role Name"
            value={form.name}
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <FBInput
            label="Role Description"
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <div className="mt-10">
          <Permissions
            selectedPermissions={form.permissions}
            handleTogglePermission={handleTogglePermission}
          />
          <FBButton className="w-full mt-6" type="submit" loading={isLoading}>
            Save
          </FBButton>
        </div>
      </form>
    </div>
  );
};

export default UpdateRole;
