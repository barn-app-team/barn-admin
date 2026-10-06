import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { updateAdmin } from "../../features/authSlice";
import { useProfileQuery } from "../../services/authApi";
import { storeAdmin } from "../../services/sessionStorage";
import Loading from "../Loading";
import { QueryError } from "../Platform/QueryError";

const Protected = ({ children }: { children: JSX.Element }) => {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const { data, isLoading, error, refetch } = useProfileQuery(undefined, {
    skip: !token,
  });
  useEffect(() => {
    if (data) {
      storeAdmin(data.data);
      dispatch(updateAdmin(data.data));
    }
  }, [data, dispatch]);
  if (!token) return <Navigate to="/login" replace />;
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  return children;
};
export default Protected;
