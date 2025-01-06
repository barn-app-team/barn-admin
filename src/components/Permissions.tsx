import { useEffect, useState } from "react";
import { useGetPermissionsQuery } from "../services/roleApi";
import FBSwitch from "./Utilities/FBSwitch";
import { Loader } from "@mantine/core";

type GroupedPermissions = {
  [category: string]: Permission[];
};

interface PermissionsProps {
  selectedPermissions: number[];
  handleTogglePermission: (permissionId: number) => void;
}

const Permissions = ({
  selectedPermissions,
  handleTogglePermission,
}: PermissionsProps) => {
  const [groupedPermissions, setGroupedPermissions] =
    useState<GroupedPermissions>({});

  const { data, isLoading, isFetching } = useGetPermissionsQuery();

  useEffect(() => {
    if (!data) return;

    setGroupedPermissions(data.data.permissions);
  }, [data]);

  if (isLoading || isFetching) {
    return (
      <div className="flex items-center justify-center p-20">
        <Loader size="lg" color="var(--primary-color)" />
      </div>
    );
  }

  return (
    <div className="border w-full">
      <div className="flex items-center justify-between border bg-[#F9FAFB] text-[#344054] text-[15px] font-semibold p-4">
        <h2>Permission</h2>
        <h2>Status</h2>
      </div>
      <section className="p-4">
        {Object.keys(groupedPermissions).map((category) => (
          <div key={category}>
            <div className="mt-4">
              <h2 className="text-[var(phospay-color-one)] pb-1">
                {category.replace(/_/g, " ").toUpperCase()}
              </h2>
            </div>
            {groupedPermissions[category].map((permission) => (
              <div key={permission.id} className="pl-4 py-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-[var(phospay-color-one)] pb-1"></h1>
                    <p className="text-[var(phospay-color-nine)] text-[14px]">
                      {permission.name}
                    </p>
                  </div>
                  <FBSwitch
                    checked={selectedPermissions.includes(permission.id)}
                    onChange={() => handleTogglePermission(permission.id)}
                  />
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
};

export default Permissions;
