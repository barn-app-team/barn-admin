import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { updateAdmin } from "../../features/authSlice";
import { useProfileQuery } from "../../services/authApi";
import { storeAdmin } from "../../services/sessionStorage";
import Loading from "../Loading";
import { QueryError } from "../Platform/QueryError";

const Protected = ({ children }: { children: JSX.Element }) => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);
  const { data, isLoading, error, refetch } = useProfileQuery(undefined, {
    skip: !isAuthenticated,
  });
  useEffect(() => {
    if (data) {
      storeAdmin(data.data);
      dispatch(updateAdmin(data.data));
    }
  }, [data, dispatch]);
  if (!isAuthenticated)
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (isLoading) return <Loading />;
  if (error) return <QueryError error={error} retry={refetch} />;
  return children;
};
export default Protected;
