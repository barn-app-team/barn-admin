import { useParams } from "react-router-dom";
import RoleForm from "../components/Platform/RoleForm";
import { usePlatformRoleQuery } from "../services/accessApi";
import Loading from "../components/Loading";
import { QueryError } from "../components/Platform/QueryError";
export default function UpdateRole() {
  const { id = "" } = useParams();
  const { data, isLoading, error, refetch } = usePlatformRoleQuery(id);
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  return data ? <RoleForm role={data.data} /> : null;
}
