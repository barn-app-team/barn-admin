import { IconDotsVertical, IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileIcon } from "../components/CustomIcons";
import Loading from "../components/Loading";
import TableLayout from "../components/TableLayout";
import { useGetPayoutsQuery } from "../services/transactionApi";
import formatCurrency from "../util/formatCurrency";
import { Input } from "@mantine/core";
import { Helmet } from "react-helmet-async";

const Payouts = () => {
  const navigate = useNavigate();
  const [payouts, setPayouts] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useGetPayoutsQuery(page);
  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });
  const [searchTerm, setSearchTerm] = useState("");

  const nextHandler = () => {
    if (payouts.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  useEffect(() => {
    if (data) {
      setPayouts(data.data.payouts.data);

      const nextPageNo = data.data.payouts.next_page_url?.split("?page=")[1];
      const prevPageNo = data.data.payouts.prev_page_url?.split("?page=")[1];

      setPaginationData({
        currentPageNumber: data.data.payouts.current_page,
        nextPageNumber: nextPageNo ? +nextPageNo : null,
        prevPageNumber: prevPageNo ? +prevPageNo : null,
      });
    }
  }, [data]);

  const tableHeads = [
    "Payout ID",
    "Provider",
    "Settled Amount",
    "Total Amount",
    "Total Charge",
    "Date",
    "Status",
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

  const filteredPayouts = payouts.filter((payout) => {
    const payoutId = "Foodbank PAY-" + payout.id;
    const settledAmount = formatCurrency(payout.amount);
    const totalAmount = formatCurrency(payout.total_amount);
    const totalCharge = formatCurrency(payout.total_charge);
    const status = payout.status.toLowerCase();

    return (
      payoutId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      settledAmount.toLowerCase().includes(searchTerm.toLowerCase()) ||
      totalAmount.toLowerCase().includes(searchTerm.toLowerCase()) ||
      totalCharge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      status.includes(searchTerm.toLowerCase())
    );
  });

  const rows = filteredPayouts.map(
    (
      { id, amount, total_amount, charge, created_at, status, provider },
      index
    ) => (
      <tr key={index}>
        <td className="text-[#344054] font-medium flex items-center gap-2">
          <span className="bg-[#FFECE5] rounded-full p-2">
            <FileIcon />
          </span>

          {"Foodbank PAY-" + id}
        </td>
        <td>{provider}</td>
        <td>{formatCurrency(amount)}</td>
        <td>{formatCurrency(total_amount)}</td>
        <td>{formatCurrency(charge)}</td>
        <td>
          <span className="text-[#344054]">
            {new Date(created_at).toLocaleString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </span>
        </td>
        <td>
          <span
            className={`${
              status === "approved"
                ? "bg-[#E7F6EC] text-[#036B26]"
                : status === "failed"
                ? "bg-[#FBEAE9] text-[#9E0A05]"
                : "bg-yellow-200 text-yellow-700"
            } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium lowercase`}
          >
            {status}
          </span>
        </td>
        <td>
          <button
            className="block p-1 rounded-lg border"
            onClick={() => navigate(`/payouts/${id}`)}
          >
            <IconDotsVertical stroke={1.5} />
          </button>
        </td>
      </tr>
    )
  );

  if (isLoading || isFetching) {
    return <Loading />;
  }

  console.log(payouts);

  return (
    <>
      <Helmet>
        <title>Payouts | Admin - Foodbank</title>
      </Helmet>

      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Payouts</h3>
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

export default Payouts;
