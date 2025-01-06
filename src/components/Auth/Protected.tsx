import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../app/store";
import { Navigate, useLocation } from "react-router-dom";
import { useGetMaintenanceStatusQuery } from "../../services/authApi";
import { setMaintenanceState } from "../../features/maintenanceSlice";
import useAutoLogout from "../../hooks/useAutoLogout";

type Props = {
  children: JSX.Element;
};

const Protected: React.FC<Props> = ({ children }) => {
  useAutoLogout(600000);
  const dispatch = useDispatch();
  const location = useLocation().pathname;
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const { data } = useGetMaintenanceStatusQuery();
  useEffect(() => {
    if (!data) return;

    dispatch(setMaintenanceState(data.data.maintenance_mode_status));
  }, [data, dispatch]);

  return isAuthenticated ? (
    children
  ) : (
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default Protected;
