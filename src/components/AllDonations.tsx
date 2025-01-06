import React from "react";
import TableLayout from "./TableLayout";
import formatCurrency from "../util/formatCurrency";
// import { IconDotsVertical } from "@tabler/icons-react";

type AllDonationsProps = {
  donations: any[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
  personal?: boolean;
  user_type?: string;
};

const AllDonations: React.FC<AllDonationsProps> = ({ donations }) => {
  const th = (
    <tr>
      <th className="table-head">Code</th>
      <th className="table-head">Product</th>
      <th className="table-head">No. of People</th>
      <th className="table-head">No. Redeemed</th>
      <th className="table-head">Sub. Total</th>
      <th className="table-head">Date</th>
      <th className="table-head">Status</th>
      {/* <th></th> */}
    </tr>
  );

  const rows = donations.map((donation, index) => (
    <tr key={index}>
      <td className="text-[#344054]">{donation.donation_code}</td>
      <td>
        <div className="flex items-center gap-2 truncate">
          <img
            src={donation.donation_products[0].product?.images?.path}
            alt={donation.donation_products[0].product.name}
            className="w-[2.3rem]"
          />

          <div>
            {donation.donation_products.map((product: any, idx: number) => (
              <span
                className="font-medium text-[var(--grey-color-900)] truncate"
                key={idx}
              >
                {product.product?.name}
                {idx < donation.donation_products.length - 1 && ", "}
              </span>
            ))}
          </div>
        </div>
      </td>

      <td className="text-[#344054]">{donation.no_of_people}</td>
      <td className="text-[#344054]">{donation.no_redeemed}</td>
      <td className="text-[#344054]">{formatCurrency(+donation.sub_total)}</td>
      <td>
        <span className="text-[#344054]">
          {new Date(donation.created_at).toLocaleString("en-US", {
            
            month: "short",
            day: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          })}
        </span>
      </td>
      <td className="text-[#344054]">
        <span
          className={`h-fit w-fit text-center p-1 rounded-xl px-3 ${
            donation.status == "completed"
              ? "bg-[#E7F6EC] text-[#036B26]"
              : "bg-[#FFECE5] text-[#AD3307]"
          }`}
        >
          {donation.status}
        </span>
      </td>
      {/* <td>
        <button className="block p-1 rounded-lg border">
          <IconDotsVertical stroke={1.5} />
        </button>
      </td> */}
    </tr>
  ));

  return (
    <div>
      <TableLayout
        th={th}
        rows={rows}
        pagination={false}
        // nextHandler={nextHandler}
        // prevHandler={prevHandler}
        // paginationData={paginationData}
      />
    </div>
  );
};
export default AllDonations;
