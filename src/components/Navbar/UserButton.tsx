import {
  UnstyledButton,
  UnstyledButtonProps,
  Group,
  Avatar,
  Text,
  createStyles,
} from "@mantine/core";

const useStyles = createStyles((theme) => ({
  user: {
    display: "block",
    padding: 0,
    color: theme.black,
  },
}));

interface UserButtonProps extends UnstyledButtonProps {
  image?: string;
  name: string;
  role: string;
}

export default function UserButton({
  image,
  name,
  role,
  ...others
}: UserButtonProps) {
  const { classes } = useStyles();

  return (
    <UnstyledButton
      className={`${classes.user} w-[100%] lg:w-[10rem]`}
      {...others}
    >
      <Group>
        <Avatar src={image} radius="xl" color="green" />

        <div style={{ flex: 1 }} className="hidden lg:block">
          <Text size="sm" weight={500}>
            {name.length > 10 ? `${name.slice(0, 10)}...` : name}
          </Text>

          <Text color="dimmed" size="xs">
            {role}
          </Text>
        </div>
      </Group>
    </UnstyledButton>
  );
}
