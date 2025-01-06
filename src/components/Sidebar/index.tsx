import { Navbar, ScrollArea, ThemeIcon, createStyles } from "@mantine/core";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/authSlice";
import { close, open } from "../../features/toggleSidebarSlice";
import { LinksGroup } from "./LinksGroup";

import { IconX } from "@tabler/icons-react";
import { RootState } from "../../app/store";

import UserButton from "./UserButton";
import logo from "/logo-icon.png";
// import { filterLinksByPermissions } from "../../util/filterLinksByPermissions";
import { mainLinks, otherLinks } from "../../links";

const useStyles = createStyles((theme) => ({
  navbar: {
    backgroundColor: "#fff",
    border: "none",
    paddingBottom: "0 !important",
    height: "100vh",
    transition: "width 0.3s ease",
  },

  header: {
    padding: theme.spacing.md,
    paddingTop: 0,
    paddingBottom: 0,
    marginLeft: `calc(${theme.spacing.md} * -1)`,
    marginRight: `calc(${theme.spacing.md} * -1)`,
    color: theme.white,
  },

  links: {
    marginLeft: `calc(${theme.spacing.md} * -1)`,
    marginRight: `calc(${theme.spacing.md} * -1)`,
  },

  linksInner: {
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.xl,
  },

  footer: {
    marginLeft: `calc(${theme.spacing.md} * -1)`,
    marginRight: `calc(${theme.spacing.md} * -1)`,
  },
}));

function Sidebar() {
  const { classes } = useStyles();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const toggleSidebarValue = useSelector(
    (state: RootState) => state.toggleSidebar.value
  );

  const { user } = useSelector((state: RootState) => state.auth);

  // const userPermissions = user?.permissions ?? [];

  // const filteredData = filterLinksByPermissions(mainLinks, userPermissions);

  // const firstFourLinks = filteredData.map((item: any) => (
  //   <LinksGroup {...item} key={item.label} />
  // ));

  const firstFourLinks = mainLinks.map((item: any) => (
    <LinksGroup {...item} key={item.label} />
  ));

  const otherLinksGroup = otherLinks.map((item: any) => (
    <LinksGroup {...item} key={item.label} />
  ));

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        dispatch(close());
      } else {
        dispatch(open());
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [dispatch]);

  const logoutHandler = async () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <Navbar
      height={800}
      width={{ sm: 280 }}
      p="md"
      className={`${classes.navbar} md:static ${
        toggleSidebarValue === true ? "fixed h-[100dvh]" : "hidden"
      }`}
      zIndex={10}
    >
      <Navbar.Section className={classes.header}>
        <div className="flex items-center justify-between lg:justify-start">
          <div
            className="flex items-center cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={logo} alt="logo" className="w-[50px]" />
            <h1 className="text-black font-medium">BARN</h1>
          </div>

          <div className="md:hidden cursor-pointer">
            <ThemeIcon
              variant="light"
              size={30}
              color="red"
              onClick={() => {
                dispatch(close());
              }}
            >
              <IconX />
            </ThemeIcon>
          </div>
        </div>
      </Navbar.Section>

      <Navbar.Section grow className={classes.links} component={ScrollArea}>
        <div
          className={`${classes.linksInner} h-[calc(100vh_-_218px)] flex flex-col justify-between`}
        >
          <div>{firstFourLinks}</div>
          <div>{otherLinksGroup}</div>
          {/* {user?.is_root_user === 1 && <div>{otherLinksGroup}</div>} */}
        </div>
      </Navbar.Section>

      <Navbar.Section className={classes.footer} onClick={logoutHandler}>
        <UserButton
          name={
            "Super Admin"
            // user?.first_name || "Super" + " " + user?.last_name || "Admin" || ""
          }
          email={user?.email || "admin@fundmybarn.com"}
        />
      </Navbar.Section>
    </Navbar>
  );
}

export default Sidebar;
