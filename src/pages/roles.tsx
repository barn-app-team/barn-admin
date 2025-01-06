import {
  IconDotsVertical,
  IconEdit,
  IconPlus,
  IconStatusChange,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import TableLayout from "../components/TableLayout";
import FBButton from "../components/Utilities/FBButton";
import { useGetRolesQuery } from "../services/roleApi";
import { StatusStyles } from "../util/statusStyles";
import { Menu } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import RoleStatusModal from "../components/Modals/RoleStatusModal";

const Roles = () => {
  const [page, setPage] = useState(1);

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [roles, setRoles] = useState<Role[]>([]);

  const { data, isLoading, isFetching } = useGetRolesQuery({ page });

  useEffect(() => {
    if (!data) return;

    setRoles(data.data.roles);

    const nextPageNo =
      data?.data?.pagination?.next_page_url?.split("?page=")[1];
    const prevPageNo =
      data?.data?.pagination?.prev_page_url?.split("?page=")[1];

    setPaginationData({
      currentPageNumber: data.data?.pagination.current_page,
      nextPageNumber: nextPageNo ? +nextPageNo : null,
      prevPageNumber: prevPageNo ? +prevPageNo : null,
    });
  }, [data]);

  const nextHandler = () => {
    if (roles.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  const th = (
    <tr>
      <th>Name</th>
      <th>Description</th>
      <th>Assignees</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  );

  const rows = roles.map((role, index) => {
    return (
      <tr key={index}>
        <td>{role.name}</td>
        <td>{role.description}</td>
        <td>{role.assignees}</td>
        <td>
          <div
            className={`${StatusStyles(
              role.status
            )} p-2 px-6 w-[100px] text-center rounded-full`}
          >
            {role.status}
          </div>
        </td>

        <td>
          <MenuToggle role={role} />
        </td>
      </tr>
    );
  });

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
        <h1 className="text-xl font-bold text-[var(--phospay-color-one)] capitalize">
          Roles
        </h1>

        <div className="flex items-center gap-4">
          <Link to="/roles/new">
            <FBButton leftIcon={<IconPlus />}>Add New</FBButton>
          </Link>
        </div>
      </div>

      <div>
        <TableLayout
          th={th}
          rows={rows}
          nextHandler={nextHandler}
          prevHandler={prevHandler}
          paginationData={paginationData}
        />
      </div>
    </section>
  );
};

const MenuToggle = ({ role }: { role: Role }) => {
  const [opened, { open, close }] = useDisclosure();
  const navigate = useNavigate();
  return (
    <>
      <RoleStatusModal opened={opened} close={close} role={role} />
      <Menu
        shadow="md"
        width={200}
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
          <button className="border p-1 rounded-lg w-fi">
            <IconDotsVertical />
          </button>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Item
            className="text-[#101928]"
            onClick={() => navigate(`/roles/${role.id}`)}
          >
            <span className="flex items-center gap-2">
              <IconEdit stroke={1.5} size={20} />
              Update role
            </span>
          </Menu.Item>

          <Menu.Item className="text-[#101928]" onClick={open}>
            <span className="flex items-center gap-2">
              <IconStatusChange stroke={1.5} size={20} /> Update role status
            </span>
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </>
  );
};

export default Roles;
