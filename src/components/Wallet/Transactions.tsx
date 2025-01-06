import { IconDotsVertical } from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import formatCurrency from "../../util/formatCurrency";
import { FileIcon } from "../CustomIcons";
import TableLayout from "../TableLayout";

type TransactionsProps = {
  transactions: any[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
  business_id: string;
};

const Transactions: React.FC<TransactionsProps> = ({
  transactions,
  nextHandler,
  prevHandler,
  pagination,
  paginationData,
  business_id,
}) => {
  const navigate = useNavigate();
  const tableHeads = [
    "Transaction ID",
    "Provider",
    "Amount",
    "Type",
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

  const rows = transactions.map(
    ({ id, amount, type, created_at, status, provider }, index) => (
      <tr key={index}>
        <td className="text-[#344054] font-medium flex items-center gap-2">
          <span className="bg-[#FFECE5] rounded-full p-2">
            <FileIcon />
          </span>

          {"FoodBank INV-" + id}
        </td>
        <td className="text-[#344054] font-medium">{provider}</td>
        <td className="text-[#344054] font-medium">{formatCurrency(amount)}</td>
        <td className="text-[#344054] font-medium">
          <span
            className={`${
              type === "credit"
                ? "bg-[#E7F6EC] text-[#036B26]"
                : "bg-[#FBEAE9] text-[#9E0A05]"
            } h-fit w-fit text-center p-1 rounded-xl px-3`}
          >
            {type}
          </span>
        </td>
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
              status === "SUCCESSFUL"
                ? "bg-[#E7F6EC] text-[#036B26]"
                : "bg-[#FBEAE9] text-[#9E0A05]"
            } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium lowercase`}
          >
            {status}
          </span>
        </td>
        <td>
          <button
            className="block p-1 rounded-lg border"
            onClick={() =>
              navigate(`/restaurants/${business_id}/transactions/${id}`)
            }
          >
            <IconDotsVertical stroke={1.5} />
          </button>
        </td>
      </tr>
    )
  );

  console.log(transactions, "transactions..");

  return (
    <div>
      <TableLayout
        th={th}
        rows={rows}
        pagination={pagination}
        nextHandler={nextHandler}
        prevHandler={prevHandler}
        paginationData={paginationData}
      />
    </div>
  );
};

export default Transactions;
