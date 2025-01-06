import { useDisclosure } from "@mantine/hooks";
import {
  IconCircleCheckFilled,
  IconCircleX,
  IconDotsVertical,
  IconInfoCircle,
  IconSearch,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import VerifyBusinessModal from "../components/Modals/VerifyBusinessModal";
import TableLayout from "../components/TableLayout";
import { Input } from "@mantine/core";
import { Helmet } from "react-helmet-async";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";
import { useGetKycQuery } from "../services/userApi";

const Kyc = () => {
  const userPermissions = useSelector(
    (state: RootState) => state.auth.user?.permissions
  );
  const [opened, { open, close }] = useDisclosure(false);
  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const [users, setUsers] = useState<any[]>([]);
  const [selectedKyc, setSelectedKyc] = useState<any | null>(null);
  const { data, isLoading, isFetching, refetch } = useGetKycQuery(page);

  useEffect(() => {
    if (!data) return;

    const users_data = data.data;
    setUsers(users_data.users.data);

    const nextPageNo = users_data?.users?.next_page_url?.split("?page=")[1];
    const prevPageNo = users_data?.users?.prev_page_url?.split("?page=")[1];

    setPaginationData({
      currentPageNumber: users_data.users.current_page,
      nextPageNumber: nextPageNo ? +nextPageNo : null,
      prevPageNumber: prevPageNo ? +prevPageNo : null,
    });
  }, [data]);

  const nextHandler = () => {
    if (users.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  const filteredUsers = users.filter((user) => {
    const businessName =
      user?.business_details?.business_name.toLowerCase() || "";
    const fullName = `${user.first_name} ${user.last_name}`.toLowerCase();
    const nin = user?.kyc?.nin?.toLowerCase() || "";
    const bvn = user?.kyc?.bvn?.toLowerCase() || "";
    const cacNumber = user?.kyc?.cac_number?.toLowerCase() || "";

    return (
      businessName.includes(searchTerm.toLowerCase()) ||
      fullName.includes(searchTerm.toLowerCase()) ||
      nin.includes(searchTerm.toLowerCase()) ||
      bvn.includes(searchTerm.toLowerCase()) ||
      cacNumber.includes(searchTerm.toLowerCase())
    );
  });

  const th = (
    <tr>
      <th className="table-head">Business Name</th>
      <th className="table-head">NIN</th>
      <th className="table-head">BVN</th>
      <th className="table-head">CAC Number</th>
      <th className="table-head">CAC Certificate</th>
      <th className="table-head">Verified</th>
      <th></th>
    </tr>
  );

  const rows = filteredUsers.map((user, index) => (
    <tr key={index}>
      <td className="flex flex-col">
        <p className="font-semibold text-[16px]">
          {user?.business_details?.business_name}
        </p>
        <span>{user?.first_name + " " + user?.last_name}</span>
      </td>

      <td>
        <span className="flex items-center gap-1">
          <span
            className={`${
              user?.kyc?.nin_verified === 1 ? "text-[#475367]" : "text-red-600"
            } "`}
          >
            {user?.kyc?.nin === null ? "not submitted" : user?.kyc?.nin}
          </span>
          {user?.kyc?.nin_verified === 1 ? (
            <IconCircleCheckFilled className="text-green-600" size={21} />
          ) : (
            <IconCircleX className="text-red-600" size={21} />
          )}
        </span>
      </td>

      <td>
        <span className="flex items-center gap-1">
          <span
            className={`${
              user?.kyc?.bvn_verified === 1 ? "text-[#475367]" : "text-red-600"
            } "`}
          >
            {user?.kyc?.bvn === null ? "not submitted" : user?.kyc?.bvn}
          </span>
          {user?.kyc?.bvn_verified === 1 ? (
            <IconCircleCheckFilled className="text-green-600" size={21} />
          ) : (
            <IconCircleX className="text-red-600" size={21} />
          )}
        </span>
      </td>

      <td>
        <span className="flex items-center gap-1">
          <span
            className={`${
              user?.kyc?.cac_verified === 1 ? "text-[#475367]" : "text-red-600"
            } "`}
          >
            {user?.kyc?.cac_number === null
              ? "not submitted"
              : user?.kyc?.cac_number}
          </span>
          {user?.kyc?.cac_verified === 1 ? (
            <IconCircleCheckFilled className="text-green-600" size={21} />
          ) : (
            <IconCircleX className="text-red-600" size={21} />
          )}
        </span>
      </td>

      <td>
        <span
          className={`flex items-center gap-1 ${
            user?.kyc?.cac_certificate !== null
              ? "text-[#475367]"
              : "text-red-600"
          } "`}
        >
          {user?.kyc?.cac_certificate === null ? (
            <span>not submitted</span>
          ) : (
            <a
              href={user?.kyc?.cac_certificate}
              target="_blank"
              className="underline underline-offset-2"
            >
              view certificate
            </a>
          )}

          {user?.kyc?.cac_certificate === null ? (
            <IconCircleX className="text-red-600" size={21} />
          ) : user?.kyc?.cac_certificate !== null &&
            user?.kyc?.cac_verified === 0 ? (
            <IconInfoCircle className="text-yellow-600" size={21} />
          ) : (
            user?.kyc?.cac_verified === 1 && (
              <IconCircleCheckFilled className="text-green-600" size={21} />
            )
          )}
        </span>
      </td>

      <td className="text-[#344054]">
        <span
          className={`font-semibold p-3 rounded-full h-[30px] w-[30px] flex items-center ${
            user?.kyc?.verified === 0
              ? "text-red-600 bg-red-200"
              : "text-green-600 bg-green-200"
          }`}
        >
          {user?.kyc?.verified === 0 ? "Pending" : "Completed"}
        </span>
      </td>

      <td>
        {userPermissions?.includes("verify-kyc") && (
          <button
            className="block p-1 rounded-lg border"
            onClick={() => {
              setSelectedKyc(user.kyc);
              open();
            }}
          >
            <IconDotsVertical stroke={1.5} />
          </button>
        )}
      </td>
    </tr>
  ));

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <>
      <Helmet>
        <title>Business KYC | Admin - Foodbank</title>
      </Helmet>

      {selectedKyc && (
        <VerifyBusinessModal
          opened={opened}
          close={close}
          kyc={selectedKyc}
          refetch={refetch}
        />
      )}

      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Business KYC</h3>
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

export default Kyc;
