import { Loader, Menu, Switch, createStyles } from "@mantine/core";
import { IconMenu2 } from "@tabler/icons-react";
import { useDispatch, useSelector } from "react-redux";
import { open } from "../../features/toggleSidebarSlice";
import { UserIcon } from "../CustomIcons";
import { useLocation, useNavigate } from "react-router-dom";
import { notifications } from "@mantine/notifications";
import {
  useDisableMaintenanceMutation,
  useEnableMaintenanceMutation,
} from "../../services/authApi";
import { useEffect, useState } from "react";
import { RootState } from "../../app/store";
import { setMaintenanceState } from "../../features/maintenanceSlice";
import { logout } from "../../features/authSlice";

const useStyles = createStyles(() => ({
  header: {
    paddingTop: 0,
    position: "sticky",
    top: "0.1px",
    backgroundColor: "#fff",
    boxShadow: "inset 1px 0px 0px #F4F4F4",
    zIndex: 2,
    borderBottom: "solid 1px #E4E7EC",
  },
}));

const Navbar = () => {
  const navigate = useNavigate();
  const { classes } = useStyles();
  const dispatch = useDispatch();
  const { pathname } = useLocation();

  const maintenanceStatus = useSelector(
    (state: RootState) => state.maintenance.value
  );

  const { user } = useSelector((state: RootState) => state.auth);

  const [enable, { isLoading }] = useEnableMaintenanceMutation();
  const [disable, { isLoading: loadingDisable }] =
    useDisableMaintenanceMutation();

  let header;
  if (pathname === "/") {
    header = "Admin Dashboard";
  } else if (pathname.startsWith("/orders")) {
    header = "Order Management";
  } else if (pathname === "/menu") {
    header = "Menus";
  } else if (pathname === "/vendors") {
    header = "Vendors";
  } else if (pathname === "/recipients") {
    header = "Recipients";
  } else if (pathname === "/donors") {
    header = "Donors";
  } else if (pathname === "/kyc") {
    header = "KYC";
  } else if (pathname.startsWith("/restaurants")) {
    header = "Restaurants";
  } else if (pathname.startsWith("/payouts")) {
    header = "Payouts";
  } else if (pathname.startsWith("/barns")) {
    header = "Barns";
  } else if (pathname.startsWith("/users")) {
    header = "Users";
  } else if (pathname.startsWith("/transactions")) {
    header = "Transactions";
  } else if (pathname === "/settings") {
    header = "Settings";
  }

  const [title, setTitle] = useState("inactive");
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setChecked(maintenanceStatus === "active" ? true : false);
    setTitle(maintenanceStatus);
  }, [maintenanceStatus]);

  const handleMaintenance = async () => {
    try {
      let res;
      if (maintenanceStatus === "active") {
        res = await disable().unwrap();
        dispatch(setMaintenanceState("inactive"));
      } else {
        res = await enable().unwrap();
        dispatch(setMaintenanceState("active"));
      }

      notifications.show({
        color: "green",
        message: res?.data?.message || "Maintenance mode switched successfully",
      });
    } catch (error: any) {
      notifications.show({
        color: "red",
        message:
          error?.data?.error ||
          "Something went wrong while switching maintenance mode",
      });
    }
  };

  const logoutHandler = async () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className={classes.header}>
      <div className="px-8 p-4 flex items-center gap-4 lg:gap-0 lg:justify-between">
        <IconMenu2
          size={30}
          className="block md:hidden cursor-pointer"
          onClick={() => {
            dispatch(open());
          }}
        />

        <h1 className="font-bold text-lg">{header}</h1>

        <div className="hidden lg:flex items-center gap-8">
          <aside className="flex items-center gap-2 border-r pr-6">
            <p className="text-sm text-[var(--grey-color-500)]">
              Maintenance Mode
            </p>
            <Switch
              size="md"
              color="#000"
              checked={checked}
              onClick={handleMaintenance}
            />

            <p className="text-[#D0D5DD] font-medium text-xs">
              {isLoading || loadingDisable ? (
                <Loader color="#4285f4" size={24} />
              ) : (
                title
              )}
            </p>
          </aside>

          <aside className="flex items-center gap-8">
            <Menu shadow="md" width={230}>
              <Menu.Target>
                <button>
                  <div className="bg-[#D7E9FD] rounded-full p-2 flex items-center justify-center h-[35px] w-[35px]">
                    <UserIcon color="#4285f4" />
                  </div>
                </button>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Label>Details</Menu.Label>
                <Menu.Item>
                  Name: {user?.first_name + " " + user?.last_name}
                </Menu.Item>
                <Menu.Item>Role: {user?.role.name}</Menu.Item>
                <Menu.Divider />
                <Menu.Label>Danger zone</Menu.Label>
                <Menu.Item color="red" onClick={logoutHandler}>
                  Log out
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </aside>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
