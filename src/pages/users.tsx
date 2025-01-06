import {
  Avatar,
  Input,
  // Input,
  Menu,
} from "@mantine/core";
import { IconDotsVertical } from "@tabler/icons-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  // BlockFilterIcon,
  EyeIcon,
} from "../components/CustomIcons";
import Loading from "../components/Loading";
import TableLayout from "../components/TableLayout";
// import FBButton from "../components/Utilities/FBButton";
import { IconSearch } from "@tabler/icons-react";
import { Helmet } from "react-helmet-async";
import useUsers from "../hooks/useUsers";
import formatPhoneNumber from "../util/formatPhoneNumber";

const Users = () => {
  const [page, setPage] = useState(1);

  const { users, isLoading, isFetching, paginationData } = useUsers(
    page,
    "vendor"
  );

  const [searchTerm, setSearchTerm] = useState<string>("");

  const nextHandler = () => {
    if (users.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  const filteredUsers = users.filter(
    (user) =>
      `${user.first_name} ${user.last_name}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formatPhoneNumber(user.phone, "NG").includes(searchTerm)
  );

  const th = (
    <tr>
      <th className="table-head">Name</th>
      <th className="table-head">Email</th>
      <th className="table-head">Joined Date</th>
      <th className="table-head block">Phone Number</th>
      <th className="table-head">User Type</th>
      <th></th>
    </tr>
  );

  const rows = filteredUsers.map((user, index) => (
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
        {formatPhoneNumber(user?.phone || "08100000000", "NG")}
      </td>

      <td className="text-[#344054]">
        <span className="capitalize bg-[#FFECE5] text-[#AD3307] font-semibold p-3 rounded-full h-[30px] w-[30px] flex items-center">
          {user.user_type}
        </span>
      </td>

      <td>
        <Toggle user={user} />
      </td>
    </tr>
  ));

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <>
      <Helmet>
        <title>Users | Admin - Foodbank</title>
      </Helmet>

      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Users</h3>
        <div className="flex items-center gap-4">
          <Input
            icon={<IconSearch stroke={2} color="#98A2B3" size={20} />}
            styles={{
              input: {
                border: "solid 1px #D0D5DD",
                backgroundColor: "#fff",
                borderRadius: "5px",
                "::placeholder": {
                  color: "#98A2B3",
                },
              },
            }}
            style={{
              boxShadow: "0px 3px 2px -2px rgba(0, 0, 0, 0.06)",
              width: "250px",
            }}
            placeholder="Search here..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <TableLayout
        th={th}
        rows={rows}
        nextHandler={nextHandler}
        prevHandler={prevHandler}
        paginationData={paginationData}
      />
    </>
  );
};

const Toggle = ({ user }: { user: User }) => {
  return (
    <Menu
      shadow="md"
      width={250}
      styles={{
        itemIcon: {
          marginRight: "1.5rem",
        },
        dropdown: {
          borderRadius: "10px",
        },
      }}
    >
      <Menu.Target>
        <button className="block p-1 rounded-lg border">
          <IconDotsVertical stroke={1.5} />
        </button>
      </Menu.Target>

      <Menu.Dropdown>
        <Link to={`/vendors/users/${user.id}`}>
          <Menu.Item
            className="text-[#101928] font-semibold"
            icon={<EyeIcon />}
          >
            View vendor
          </Menu.Item>
        </Link>
      </Menu.Dropdown>
    </Menu>
  );
};

export default Users;
