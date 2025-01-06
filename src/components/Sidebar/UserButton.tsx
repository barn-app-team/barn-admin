import { Avatar } from "@mantine/core";
import React from "react";
import { SignOutIcon } from "../CustomIcons";
import getInitials from "../../util/getInitials";

type UserButtonProps = {
  name: string;
  email: string;
  image?: string;
};

const UserButton: React.FC<UserButtonProps> = ({ name, email, image }) => {
  return (
    <div className="p-4 flex items-center justify-between text-white">
      <div className="flex items-center gap-4">
        <Avatar
          radius="xl"
          src={image}
          styles={{
            placeholder: {
              color: "#101928",
            },
          }}
        >
          {getInitials(name)}
        </Avatar>

        <div>
          <p className="font-bold text-md text-[#101928]" title={name}>
            {name}
          </p>
          <p className="text-xs text-[var(--grey-color-400)]" title={email}>
            {email.length > 20 ? email.slice(0, 20) + "..." : email}
          </p>
        </div>
      </div>

      <button>
        <SignOutIcon color="#101928" />
      </button>
    </div>
  );
};
export default UserButton;
