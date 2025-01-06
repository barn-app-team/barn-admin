import formatCurrency from "../util/formatCurrency";
import TableLayout from "./TableLayout";

type BranchesProps = {
  branches: any[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
};

const Branches: React.FC<BranchesProps> = ({
  branches,
  nextHandler,
  prevHandler,
  pagination,
  paginationData,
}) => {
  const th = (
    <tr>
      <th className="table-head">Name</th>
      <th className="table-head">Address</th>
      <th className="table-head">Wallet</th>
      <th className="table-head">Total Sales</th>
      <th className="table-head">Date Added</th>
    </tr>
  );

  const rows = branches.map((branch, index) => (
    <tr key={index}>
      <td>{branch.branch.name}</td>
      <td>{branch.branch.address}</td>
      <td>{formatCurrency(branch.branch.wallet.balance)}</td>
      <td>{formatCurrency(branch.total_sales)}</td>
      <td>
        <span className="text-[#344054]">
          {new Date(branch.branch.created_at).toLocaleString("en-US", {
            
            month: "short",
            day: "2-digit",
            year: "numeric",
          })}
        </span>
      </td>
    </tr>
  ));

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

export default Branches;
