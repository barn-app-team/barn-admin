import { Box, Group, createStyles } from "@mantine/core";
import { useDispatch } from "react-redux";
import { NavLink } from "react-router-dom";
import { close, open } from "../../features/toggleSidebarSlice";

const useStyles = createStyles((theme) => ({
  control: {
    fontWeight: 400,
    display: "block",
    width: "100%",
    padding: `${theme.spacing.sm} ${theme.spacing.sm}`,
    color: "#AFAFAF",
    fontSize: theme.fontSizes.sm,

    "&:hover": {
      color: "var(--primary-color)",
    },
  },
}));

interface LinksGroupProps {
  icon: React.FC<any>;
  label: string;
  link: string;
}

export function LinksGroup({ icon: Icon, label, link }: LinksGroupProps) {
  const { classes } = useStyles();
  const dispatch = useDispatch();

  const clickHandler = () => {
    if (window.innerWidth < 768) {
      dispatch(close());
    } else {
      dispatch(open());
    }
  };

  return (
    <div className="px-4 py-1">
      <NavLink className={classes.control} to={link} onClick={clickHandler}>
        <Group position="apart" spacing={0}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <div className="text-[#98A2B3]">
              <Icon />
            </div>
            <Box ml="md">{label}</Box>
          </Box>
        </Group>
      </NavLink>
    </div>
  );
}
