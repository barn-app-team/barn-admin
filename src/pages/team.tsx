import { Menu } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
  IconDotsVertical,
  IconEdit,
  IconLink,
  IconLoader2,
  IconSend,
  IconStatusChange,
  IconTrash,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import TeamMemberStatusModal from "../components/Modals/TeamMemberStatusModal";
import TableLayout from "../components/TableLayout";
import FBButton from "../components/Utilities/FBButton";
import {
  useGetTeamMembersQuery,
  useResendTeamMemberInviteMutation,
} from "../services/teamApi";
import { StatusStyles } from "../util/statusStyles";
import { notifications } from "@mantine/notifications";
import DeleteTeamMemberModal from "../components/Modals/DeleteTeamMemberModal";

const Teams = () => {
  const [page, setPage] = useState(1);

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [teams, setTeams] = useState<Team[]>([]);

  const { data, isLoading, isFetching, refetch } = useGetTeamMembersQuery({
    page,
  });

  useEffect(() => {
    if (!data) return;

    setTeams(data.data.team_members.data);

    const nextPageNo =
      data?.data?.team_members?.next_page_url?.split("?page=")[1];
    const prevPageNo =
      data?.data?.team_members?.prev_page_url?.split("?page=")[1];

    setPaginationData({
      currentPageNumber: data?.data?.team_members.current_page,
      nextPageNumber: nextPageNo ? +nextPageNo : null,
      prevPageNumber: prevPageNo ? +prevPageNo : null,
    });
  }, [data]);

  const nextHandler = () => {
    if (teams.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  const th = (
    <tr>
      <th>User</th>
      <th>Email</th>
      <th>Role</th>
      <th>Status</th>
      <th>Actions</th>
    </tr>
  );

  const rows = teams.map((team, index) => {
    return (
      <tr key={index}>
        <td>
          {team.first_name !== null
            ? team.first_name + " " + team.last_name
            : "pending"}
        </td>
        <td>{team.email}</td>
        <td>{team.role.name}</td>
        <td>
          <div
            className={`${StatusStyles(
              team.status
            )} p-2 px-6 w-[100px] text-center rounded-full`}
          >
            {team.status}
          </div>
        </td>

        <td>
          <MenuToggle team={team} refetch={refetch} />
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
          Teams
        </h1>

        <div className="flex items-center gap-4">
          <Link to="/teams/invite">
            <FBButton leftIcon={<IconLink />}>Invite new member</FBButton>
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

const MenuToggle = ({ team, refetch }: { team: Team; refetch: () => void }) => {
  const navigate = useNavigate();

  const [opened, { open, close }] = useDisclosure();
  const [openedDelete, { open: openDelete, close: closeDelete }] =
    useDisclosure();

  const [resend, { isLoading }] = useResendTeamMemberInviteMutation();

  const resendHandler = async () => {
    const form = {
      email: team.email,
      role_id: team.role.id,
    };

    try {
      const res = await resend(form).unwrap();

      notifications.show({
        color: "green",
        message: res?.message || "Invite resent successfully",
      });

      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message:
          error?.data?.error || "Something went wrong while resending invite",
      });
    }
  };

  return (
    <>
      <DeleteTeamMemberModal
        opened={openedDelete}
        close={closeDelete}
        team={team}
      />
      <TeamMemberStatusModal opened={opened} close={close} team={team} />
      {isLoading ? (
        <button className="border p-1 rounded-lg flex items-center justify-center">
          <IconLoader2 className="animate-spin" stroke={1.5} size={20} />
        </button>
      ) : (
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
            <button className="border p-1 rounded-lg">
              <IconDotsVertical />
            </button>
          </Menu.Target>

          <Menu.Dropdown>
            {team.status !== "pending" ? (
              <>
                <Menu.Item
                  className="text-[#101928]"
                  onClick={() => navigate(`/teams/${team.id}`)}
                >
                  <span className="flex items-center gap-2">
                    <IconEdit stroke={1.5} size={20} />
                    Update member
                  </span>
                </Menu.Item>

                <Menu.Item className="text-[#101928]" onClick={open}>
                  <span className="flex items-center gap-2">
                    <IconStatusChange stroke={1.5} size={20} />
                    Update status
                  </span>
                </Menu.Item>
              </>
            ) : (
              <Menu.Item className="text-[#101928]" onClick={resendHandler}>
                <span className="flex items-center gap-2">
                  <IconSend stroke={1.5} size={20} />
                  Resend Invite
                </span>
              </Menu.Item>
            )}

            {/* {userPermissions?.includes("delete_team") && ( */}
            <Menu.Item className="text-[#101928]" onClick={openDelete}>
              <span className="flex items-center gap-2">
                <IconTrash stroke={1.5} size={20} />
                Delete member
              </span>
            </Menu.Item>
            {/* )} */}
          </Menu.Dropdown>
        </Menu>
      )}
    </>
  );
};

export default Teams;
