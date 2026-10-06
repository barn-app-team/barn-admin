import { Badge } from "@mantine/core";
import { formatLabel } from "../util/formatLabel";

export default function PermissionGroups({
  permissions,
}: {
  permissions: string[];
}) {
  if (permissions.length === 0) {
    return <span className="text-gray-500">No permissions assigned</span>;
  }

  const groups = permissions.reduce<Record<string, string[]>>(
    (result, permission) => {
      const [action, ...resourceParts] = permission.split("-");
      const resource = resourceParts.join("-") || "general";
      (result[resource] ??= []).push(action);
      return result;
    },
    {},
  );

  return (
    <div className="divide-y divide-gray-200">
      {Object.entries(groups).map(([resource, actions]) => (
        <div
          key={resource}
          className="grid gap-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-[180px_1fr] sm:items-center"
        >
          <h3 className="font-medium">{formatLabel(resource)}</h3>
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => (
              <Badge
                key={`${resource}-${action}`}
                color="gray"
                variant="light"
                tt="none"
              >
                {formatLabel(action)}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
