import { Avatar, Menu } from "@mantine/core";
// import { useDisclosure } from "@mantine/hooks";
import { IconDotsVertical } from "@tabler/icons-react";
import React from "react";
import { Link } from "react-router-dom";
import formatCurrency from "../util/formatCurrency";
import { EyeIcon } from "./CustomIcons";
import TableLayout from "./TableLayout";

type OrdersProps = {
  orders: Order[];
  pagination?: boolean;
  nextHandler?: () => void;
  prevHandler?: () => void;
  paginationData?: Pagination;
  personal?: boolean;
  user_type?: string;
};

const Orders: React.FC<OrdersProps> = ({
  orders,
  pagination = true,
  nextHandler,
  prevHandler,
  paginationData,
  personal,
  user_type,
}) => {
  const th = (
    <tr>
      <th className="table-head">Id</th>
      {!personal && <th className="table-head">Name</th>}
      {/* <th className="table-head">Order</th> */}
      <th className="table-head">Number</th>
      <th className="table-head block">Type</th>
      {/* {user_type !== "vendor" && !personal && (
        <th className="table-head">Vendor</th>
      )} */}
      <th className="table-head">Date</th>
      <th className="table-head">Status</th>
      <th></th>
    </tr>
  );

  const rows = orders.map((order, index) => (
    <tr key={index}>
      <td>{order.id}</td>
      {!personal && (
        <td className="flex items-center gap-4">
          <Avatar
            radius="xl"
            src={order.user?.avatar}
            styles={{
              placeholder: {
                color: "#F56630",
                backgroundColor: "#FFECE5",
              },
            }}
          >
            {order.user?.first_name.slice(0, 1)}
          </Avatar>

          <span className="flex flex-col gap-1">
            <span>{order.user?.first_name}</span>
            <span className="text-[#475367]">
              {order.user?.email?.length > 10
                ? order.user?.email.slice(0, 10) + "..."
                : order.user?.email}
            </span>
          </span>
        </td>
      )}

      <td>
        <span className="flex items-center gap-2">
          <img
            src={
              order.order_products.length > 0
                ? order?.order_products?.[0]?.products.images[0]?.path
                : ""
            }
            alt={
              order.order_products.length > 0
                ? order?.order_products?.[0]?.products.name
                : ""
            }
            className="w-[2.3rem]"
          />

          <span>
            {order?.order_products.map((product, idx) => (
              <span
                className="font-medium text-[var(--grey-color-900)] truncate"
                key={idx}
              >
                {product.products.name}
                {idx < order?.order_products.length - 1 && ", "}
              </span>
            ))}
          </span>
        </span>
      </td>

      <td className="text-[#344054]">{formatCurrency(+order.sub_total)}</td>

      <td>
        <span
          className={`h-fit w-fit text-center p-1 rounded-xl px-3 ${
            order.is_reoccuring == 0
              ? "bg-[#E3EFFC] text-[#04326B]"
              : "bg-[#FFECE5] text-[#AD3307]"
          }`}
        >
          {order.is_reoccuring == 0 ? "Single" : "Recurring"}
        </span>
      </td>

      {user_type !== "vendor" && !personal && (
        <td>
          {order.vendor_business?.business_details.business_name}
          {/* {order.vendor_business?.business_details.business_name.length > 18
            ? order.vendor_business?.business_details.business_name.slice(
                0,
                18
              ) + "..."
            : order.vendor_business?.business_details.business_name} */}
        </td>
      )}

      <td>
        <span className="text-[#344054]">
          {new Date(order.created_at).toLocaleString("en-US", {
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
            order.status === "pending"
              ? "bg-[#FBEAE9] text-[#9E0A05]"
              : order.status === "delivered"
              ? "bg-[#E7F6EC] text-[#036B26]"
              : "bg-[#FEF6E7] text-[#865503]"
          } h-fit block w-[150px] text-center p-1 rounded-xl px-3 capitalize`}
        >
          {order.status.replace(/-/g, " ")}
        </span>
      </td>

      <td>
        <OrderToggle order={order} />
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

const OrderToggle = ({ order }: { order: Order }) => {
  // const [
  //   openedOrderStatus,
  //   { open: openOrderStatus, close: closeOrderStatus },
  // ] = useDisclosure(false);

  return (
    <>
      {/* {openedOrderStatus && (
        <OrderStatusModal
          opened={openedOrderStatus}
          close={closeOrderStatus}
          order={order}
        />
      )} */}

      <Menu
        shadow="md"
        width={250}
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
          <button className="block p-1 rounded-lg border">
            <IconDotsVertical stroke={1.5} />
          </button>
        </Menu.Target>

        <Menu.Dropdown>
          {/* {order.is_reoccuring == 0 && order.status !== "delivered" && (
            <Menu.Item
              className="text-[#101928] font-semibold hover:bg-[#FBEAE9] hover:text-[#D42620]"
              icon={<InfoTriangleIcon />}
              // onClick={openOrderStatus}
            >
              Change Order Status
            </Menu.Item>
          )} */}
          <Link to={`/orders/${order.id}`}>
            <Menu.Item
              className="text-[#101928] font-semibold"
              icon={<EyeIcon />}
            >
              View Order
            </Menu.Item>
          </Link>
        </Menu.Dropdown>
      </Menu>
    </>
  );
};

export default Orders;
