import { IconChevronRight, IconDotsVertical } from "@tabler/icons-react";
import TableLayout from "../TableLayout";
import { Link, useNavigate } from "react-router-dom";
import { Avatar } from "@mantine/core";
import formatPhoneNumber from "../../util/formatPhoneNumber";

const NewUsers = ({ users }: { users: User[] }) => {
  const navigate = useNavigate();

  const tableHeads = [
    "Name",
    "Email",
    "Joined Date",
    "Phone Number",
    "User Type",
  ];

  const th = (
    <tr>
      {tableHeads.map((head, index) => (
        <th key={index} className="table-head">
          {head}
        </th>
      ))}
      <th></th>
    </tr>
  );

  const rows = users.map((user, index) => (
    <tr key={index}>
      <td className="flex items-center gap-4">
        <Avatar
          radius="xl"
          src={user?.avatar}
          styles={{
            placeholder: {
              color: "#F56630",
              backgroundColor: "#FFECE5",
            },
          }}
        >
          {user?.first_name?.slice(0, 1)}
        </Avatar>

        <span>{user?.first_name + " " + user?.last_name}</span>
      </td>

      <td>
        <span className="text-[#475367]">
          {user?.email?.length > 18
            ? user?.email.slice(0, 18) + "..."
            : user?.email}
        </span>
      </td>

      <td>
        <span className="text-[#344054]">
          {new Date(user.created_at).toLocaleString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
        </span>
      </td>

      <td className="text-[#344054]">
        {formatPhoneNumber(user?.phone || "2348153537619", "NG")}
      </td>

      <td className="text-[#344054]">
        <span
          className={`${
            user?.user_type === "vendor"
              ? "bg-[#FFECE5] text-[#AD3307]"
              : user?.user_type === "recipient"
              ? "bg-[#E7F6EC] text-[#036B26]"
              : "bg-[#E3EFFC] text-[#04326B]"
          } font-semibold p-3 rounded-full h-[30px] w-fit flex items-center capitalize`}
        >
          {user.user_type}
        </span>
      </td>

      <td>
        <button
          className="block p-1 rounded-lg border"
          onClick={() =>
            navigate(`/${user.user_type.toLowerCase()}s/users/${user.id}`)
          }
        >
          <IconDotsVertical stroke={1.5} />
        </button>
      </td>
    </tr>
  ));

  return (
    <div>
      <div className="flex justify-between items-center">
        <p className="font-bold">New Users</p>

        <Link
          to="/recipients"
          className="flex items-center gap-1 text-[var(--primary-color)] text-sm hover:underline underline-offset-2"
        >
          See All
          <IconChevronRight />
        </Link>
      </div>

      <TableLayout th={th} rows={rows} pagination={false} />
    </div>
  );
};

export default NewUsers;
