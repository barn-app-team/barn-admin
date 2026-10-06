import { Button, TextInput } from "@mantine/core";
import { Link } from "react-router-dom";
import { useState } from "react";
import DataTable from "../components/DataTable";
import { useAdminsQuery } from "../services/accessApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
import PageHeader from "../components/PageHeader";
import { formatDate } from "../util/formatDate";
import { usePermission } from "../app/hooks";
export default function Team() {
  const canViewRoles = usePermission("view-roles");
  const canCreate = usePermission("create-admins") && canViewRoles;
  const canEdit = usePermission("edit-admins") && canViewRoles;
  const { data, isLoading, error, refetch } = useAdminsQuery();
  const [search, setSearch] = useState("");
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  if (!data) return null;

  const admins = data.data.filter((admin) =>
    `${admin.name} ${admin.email}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <div className="space-y-6">
      <PageHeader title="Team admins">
        {canCreate && (
          <Button component={Link} to="/teams/new">
            Add admin
          </Button>
        )}
      </PageHeader>
      <TextInput
        name="search"
        autoComplete="off"
        label="Search"
        value={search}
        onChange={(event) => setSearch(event.currentTarget.value)}
        placeholder="Name or email…"
      />
      <DataTable
        label="Team admins"
        headers={["Name", "Email", "Roles", "Created", "Actions"]}
        rows={admins.map((admin) => (
          <tr key={admin.id}>
            <td>{admin.name}</td>
            <td>{admin.email}</td>
            <td>{admin.roles.join(", ") || "Unassigned"}</td>
            <td>{admin.created_at ? formatDate(admin.created_at) : "—"}</td>
            <td>
              {canEdit ? (
                <Button
                  component={Link}
                  to={`/teams/${admin.id}`}
                  variant="subtle"
                >
                  Manage roles
                </Button>
              ) : (
                "—"
              )}
            </td>
          </tr>
        ))}
      />
    </div>
  );
}
