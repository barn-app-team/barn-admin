import TableLayout from "./TableLayout";

type PromotionsProps = {
  promotions: any[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
};

const Promotions: React.FC<PromotionsProps> = ({
  promotions,
  nextHandler,
  prevHandler,
  pagination,
  paginationData,
}) => {
  const tableHeads = [
    "Discount Name",
    "Discount",
    "Offer Start Date",
    "Offer Valid Date",
    "Status",
  ];

  const th = (
    <tr>
      {tableHeads.map((head, index) => (
        <th key={index} className="table-head">
          {head}
        </th>
      ))}
    </tr>
  );

  const rows = promotions.map(
    ({ name, discount, start_date, end_date, status }, index) => (
      <tr key={index}>
        <td className="text-[#101928] font-medium">{name}</td>
        <td className="text-[#101928] font-medium">{`${discount}%`}</td>
        <td>
          <span className="text-[#101928]">
            {new Date(start_date).toLocaleString("en-US", {
              
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </span>
        </td>
        <td>
          <span className="text-[#101928]">
            {new Date(end_date).toLocaleString("en-US", {
              
              month: "short",
              day: "2-digit",
              year: "numeric",
            })}
          </span>
        </td>
        <td>
          <span
            className={`${
              status === "active"
                ? "bg-[#E7F6EC] text-[#036B26]"
                : "bg-[#FBEAE9] text-[#9E0A05]"
            } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium`}
          >
            {status}
          </span>
        </td>
      </tr>
    )
  );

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

export default Promotions;
