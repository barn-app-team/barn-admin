import formatCurrency from "../../util/formatCurrency";
import TableLayout from "../TableLayout";
// import { IconCheck } from "@tabler/icons-react";

interface FoodMenuProps {
  menus: Product[];
  personal?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
  pagination?: boolean;
}

const FoodMenu: React.FC<FoodMenuProps> = ({
  menus,
  personal,
  pagination,
  nextHandler,
  prevHandler,
  paginationData,
}) => {
  const th = (
    <tr>
      {!personal && <th>Vendor</th>}
      <th>Menu</th>
      <th>Category</th>
      <th>Amount</th>
      <th>Date Created</th>
      <th>Status</th>
    </tr>
  );

  const rows = menus.map((menu, index) => (
    <tr key={index}>
      {!personal && <td>{menu?.business?.business_details?.business_name}</td>}
      <td>
        <span className="flex items-center gap-2">
          <img
            src={
              menu?.product_images?.length ? menu.product_images[0]?.path : ""
            }
            alt={menu.name}
            className="w-[3rem]"
          />
          <span className="font-medium text-[var(--grey-color-900)] capitalize">
            {menu.name}
          </span>
        </span>
      </td>

      <td>
        <span className="h-fit !min-w-[5rem] text-center p-1 rounded-xl px-3 text-[#04326B] bg-[#E3EFFC] capitalize">
          {menu.product_category?.name}
        </span>
      </td>
      <td className="text-[#344054]">{formatCurrency(+menu.price)}</td>

      <td>
        <span className="text-[#344054]">
          {new Date(menu.created_at).toLocaleString("en-US", {
            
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
            menu.stock_status === 1
              ? "bg-[#E7F6EC] text-[#036B26]"
              : "bg-[#FBEAE9] text-[#9E0A05]"
          } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium`}
        >
          {menu.stock_status === 0 ? "Out of stock" : "In stock"}
        </span>
      </td>
    </tr>
  ));

  return (
    <div>
      <TableLayout
        th={th}
        rows={rows}
        nextHandler={nextHandler}
        prevHandler={prevHandler}
        paginationData={paginationData}
        pagination={pagination}
      />
    </div>
  );
};

export default FoodMenu;
