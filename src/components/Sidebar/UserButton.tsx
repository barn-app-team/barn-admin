import { Avatar, UnstyledButton } from "@mantine/core";
import { IconLogout } from "@tabler/icons-react";
import getInitials from "../../util/getInitials";

type UserButtonProps = {
  name: string;
  email: string;
  loading: boolean;
  onLogout: () => void;
};

const UserButton = ({ name, email, loading, onLogout }: UserButtonProps) => {
  return (
    <UnstyledButton
      className="flex w-full items-center justify-between p-4 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:outline-none focus-visible:ring-inset"
      disabled={loading}
      onClick={onLogout}
      aria-label="Log out"
    >
      <div className="flex items-center gap-4">
        <Avatar radius="xl" color="blue">
          {getInitials(name)}
        </Avatar>
        <div className="min-w-0 text-left">
          <p className="font-semibold text-gray-900" title={name}>
            {name}
          </p>
          <p className="truncate text-xs text-gray-400" title={email}>
            {email}
          </p>
        </div>
      </div>
      <IconLogout size={18} className="text-gray-700" aria-hidden="true" />
    </UnstyledButton>
  );
};
export default UserButton;
