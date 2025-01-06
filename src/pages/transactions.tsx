import { skipToken } from "@reduxjs/toolkit/dist/query";
import { IconDotsVertical } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import TableLayout from "../components/TableLayout";
import FBInput from "../components/Utilities/FBInput";
import FBSelect from "../components/Utilities/FBSelect";
import { useGetProviderTransactionsQuery } from "../services/transactionApi";
import formatCurrency from "../util/formatCurrency";
import { Helmet } from "react-helmet-async";

const Transactions = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [type, setType] = useState<string | undefined | null>(undefined);
  const [amountFrom, setAmountFrom] = useState<number | undefined>(undefined);
  const [amountTo, setAmountTo] = useState<number | undefined>(undefined);
  const [provider, setProvider] = useState<string | undefined | null>(
    undefined
  );
  const [searchTerm, setSearchTerm] = useState<string>("");

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [transactions, setTransactions] = useState<any[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<any[]>([]);

  const queryParams = {
    page,
    type,
    provider,
  };

  const { data, isLoading, isFetching } = useGetProviderTransactionsQuery(
    provider || type !== null ? queryParams : skipToken
  );

  useEffect(() => {
    if (data) {
      const transactions = data.data.transactions;
      setTransactions(transactions.data);

      const nextPageNo = transactions?.next_page_url?.split("?page=")[1];
      const prevPageNo = transactions?.prev_page_url?.split("?page=")[1];

      setPaginationData({
        currentPageNumber: transactions.current_page,
        nextPageNumber: nextPageNo ? +nextPageNo : null,
        prevPageNumber: prevPageNo ? +prevPageNo : null,
      });
    }
  }, [data]);

  useEffect(() => {
    const filtered = transactions.filter((transaction) => {
      const userName = (
        transaction?.user?.first_name +
        " " +
        transaction?.user?.last_name
      ).toLowerCase();
      const providerName = transaction.channel.toLowerCase();
      const transactionType = transaction.type.toLowerCase();
      const amount = transaction.amount;
      const transactionStatus = transaction.status.toLowerCase();

      const matchesSearchTerm =
        userName.includes(searchTerm.toLowerCase()) ||
        providerName.includes(searchTerm.toLowerCase()) ||
        transactionType.includes(searchTerm.toLowerCase()) ||
        transactionStatus.includes(searchTerm.toLowerCase());

      const matchesType = type ? transactionType === type.toLowerCase() : true;
      const matchesProvider = provider
        ? provider.toLowerCase() === transaction.channel.toLowerCase()
        : true;
      const matchesAmount =
        (amountFrom === undefined || amount >= amountFrom) &&
        (amountTo === undefined || amount <= amountTo);

      return (
        matchesSearchTerm && matchesType && matchesProvider && matchesAmount
      );
    });

    setFilteredTransactions(filtered);
  }, [searchTerm, type, provider, amountFrom, amountTo, transactions]);

  const nextHandler = () => {
    if (filteredTransactions.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  const th = (
    <tr>
      <th>Initiated by</th>
      <th>Provider</th>
      <th>Type</th>
      <th>Settled Amount</th>
      <th>Total Amount</th>
      <th>Total Charge</th>
      <th>Date</th>
      <th>Status</th>
      <th></th>
    </tr>
  );

  const rows = filteredTransactions.map((transaction, index) => (
    <tr key={index}>
      <td>
        {transaction?.user?.first_name + " " + transaction?.user?.last_name}
      </td>
      <td>{transaction.provider}</td>
      <td className="text-[#344054]">
        <span
          className={`${
            transaction.type === "credit"
              ? "bg-[#E7F6EC] text-[#036B26]"
              : "bg-[#FBEAE9] text-[#9E0A05]"
          } h-fit w-fit text-center p-1 rounded-xl px-3`}
        >
          {transaction.type}
        </span>
      </td>
      <td>{formatCurrency(transaction.amount)}</td>
      <td>{formatCurrency(transaction.total_amount)}</td>
      <td>{formatCurrency(transaction.total_charge)}</td>
      <td>{new Date(transaction.created_at).toLocaleDateString()}</td>
      <td>
        <span
          className={`lowercase ${
            transaction.status.toLowerCase() === "successful"
              ? "bg-[#E7F6EC] text-[#036B26]"
              : transaction.status.toLowerCase() === "failed"
              ? "bg-[#FBEAE9] text-[#9E0A05]"
              : "bg-yellow-200 text-yellow-700"
          } h-fit block w-[150px] text-center p-1 rounded-xl px-3`}
        >
          {transaction.status}
        </span>
      </td>
      <td>
        <button
          className="block p-1 rounded-lg border"
          onClick={() => navigate(`/transactions/${transaction.id}`)}
        >
          <IconDotsVertical stroke={1.5} />
        </button>
      </td>
    </tr>
  ));

  if (isLoading || isFetching) {
    return <Loading />;
  }

  console.log(transactions, "/////");

  return (
    <>
      <Helmet>
        <title>Transactions | Admin - Foodbank</title>
      </Helmet>

      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Transactions</h3>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-4 mt-6">
        <div className="border p-2 rounded-sm grid grid-cols-2 gap-2">
          <FBSelect
            label="Sort by providers"
            placeholder="Select one..."
            data={["All", "Anchor", "Squadco", "FCMB"]}
            onChange={(value) => {
              setProvider(value as string);
              setPage(1);
            }}
            value={provider}
            allowDeselect
          />

          <FBSelect
            label="Sort by type"
            placeholder="Select one..."
            data={["Credit", "Debit"]}
            onChange={(value) => {
              setType(value as string);
              setPage(1);
            }}
            value={type}
            allowDeselect
          />
        </div>

        <div className="border p-2 rounded-sm grid grid-cols-4 gap-2">
          <div className="lg:col-span-2">
            <FBInput
              label="Amount From"
              placeholder="₦2,000"
              onChange={(e) => {
                const value = e.target.value
                  ? Number(e.target.value)
                  : undefined;
                setAmountFrom(value);
              }}
              value={amountFrom || ""}
            />
          </div>
          <div className="lg:col-span-2">
            <FBInput
              label="Amount To"
              placeholder="₦3,000"
              onChange={(e) => {
                const value = e.target.value
                  ? Number(e.target.value)
                  : undefined;
                setAmountTo(value);
              }}
              value={amountTo || ""}
            />
          </div>
        </div>
      </div>

      <div className="mt-4">
        <FBInput
          label="Search"
          placeholder="Search by name, provider or type..."
          onChange={(e) => setSearchTerm(e.target.value)}
          value={searchTerm}
        />
      </div>

      <div className="mt-6">
        <TableLayout
          th={th}
          rows={rows}
          nextHandler={nextHandler}
          prevHandler={prevHandler}
          paginationData={paginationData}
          colSpan={9}
        />
      </div>
    </>
  );
};

export default Transactions;
