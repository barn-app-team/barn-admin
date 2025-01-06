import { Avatar } from "@mantine/core";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FBCard from "../components/Core/FBCard";
import { CallIcon, LocationIcon } from "../components/CustomIcons";
import Loading from "../components/Loading";
import ReoccurringOrdersList from "../components/Orders/ReoccurringOrdersList";
import { useGetOrderQuery } from "../services/orderApi";
import formatCurrency from "../util/formatCurrency";
import formatPhoneNumber from "../util/formatPhoneNumber";

const OrderDetails = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const order_code = pathname.split("/")[2];
  const [order, setOrder] = useState<Order>();

  const { data, isLoading, isFetching } = useGetOrderQuery(order_code);

  useEffect(() => {
    if (isLoading || isFetching) return;
    setOrder(data.data.order);
  }, [data, isFetching, isLoading]);

  if (isLoading || isFetching || !order) {
    return <Loading />;
  }

  return (
    <>
      <Helmet>
        <title>Order No {order_code} | Admin - Foodbank</title>
      </Helmet>

      {/* <PrintInvoiceModal opened={opened} close={close} /> */}
      <div className="space-y-8 text-[#344054]">
        <p className="text-[var(--grey-color-400)]">
          <Link to="" className="hover:underline" onClick={() => navigate(-1)}>
            Order
          </Link>{" "}
          /{" "}
          <span className="text-[#EB5017]">
            {order.donation_id
              ? "Donated"
              : order.is_reoccuring == 0
              ? ""
              : "Reoccurring"}{" "}
            Order Details
          </span>
        </p>

        <section>
          <FBCard className="!w-full space-y-8">
            {/* <div className="flex justify-end">
              <FBButton
                onClick={open}
                leftIcon={<PrinterIcon />}
                className="bg-[#EB5017] hover:bg-[#EB5017] hover:opacity-80 rounded-lg"
              >
                Print Invoice
              </FBButton>
            </div> */}
            <div className="flex items-center justify-between text-xs flex-wrap gap-4 bg-[#F7F9FC] p-2 rounded-sm font-medium">
              <p>
                Order Code:{" "}
                <span className="font-semibold">{order.order_code}</span>
              </p>

              <p>
                Order Date:{" "}
                <span className="font-semibold">
                  {new Date(order.created_at).toLocaleDateString()}
                </span>
              </p>

              <div className="flex items-center gap-2">
                <p>Delivery Type</p>
                <p
                  className={`${
                    order.type === "delivery"
                      ? "bg-[#FBEAE9] text-[#9E0A05]"
                      : order.type === "delivered"
                      ? "bg-[#E7F6EC] text-[#036B26]"
                      : "bg-[#FEF6E7] text-[#865503]"
                  } h-fit text-center p-1 rounded-xl px-2 capitalize`}
                >
                  {order.type.replace(/-/g, " ")}
                </p>
              </div>

              {order.is_reoccuring == 0 && (
                <div className="flex items-center gap-2">
                  <p>Status</p>
                  <p
                    className={`${
                      order.status === "pending-delivery"
                        ? "bg-[#FBEAE9] text-[#9E0A05]"
                        : order.status === "delivered"
                        ? "bg-[#E7F6EC] text-[#036B26]"
                        : "bg-[#FEF6E7] text-[#865503]"
                    } h-fit text-center p-1 rounded-xl px-2 capitalize`}
                  >
                    {order.status.replace(/-/g, " ")}
                  </p>
                </div>
              )}
            </div>

            <div>
              <div className="bg-[#F0F2F5] p-4 grid lg:grid-cols-7 gap-10 text-xs font-medium">
                <p className="col-span-4">Order</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total Price</p>
              </div>

              <div className="p-4 grid lg:grid-cols-7 gap-10 text-sm">
                <div className="col-span-4 flex gap-6">
                  <img
                    src={order.order_products[0].products.images[0]?.path}
                    alt={order.order_products[0].products.name}
                    className="rounded-xl w-[250px]"
                  />

                  <div className="space-y-4 text-[#101928] font-semibold">
                    {order.order_products.map((product, idx) => (
                      <p
                        className="font-medium text-[var(--grey-color-900)]"
                        key={idx}
                      >
                        {product.products.name}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  {order.order_products.map((product, idx) => (
                    <p key={idx}>{formatCurrency(+product.products.price)}</p>
                  ))}
                </div>

                <div className="space-y-4">
                  {order.order_products.map((product, idx) => (
                    <p key={idx}>{parseInt(product.quantity)}</p>
                  ))}
                </div>

                <div className="space-y-4">
                  {order.order_products.map((product, idx) => (
                    <p key={idx}>{formatCurrency(+product.total_price)}</p>
                  ))}
                </div>

                <p className="col-span-6">subtotal</p>
                <p>{formatCurrency(+order.sub_total)}</p>
              </div>

              {order.pin && order.is_validated === 0 ? (
                <div className="mt-6 flex flex-col gap-2 w-fit">
                  <p className="font-semibold text-sm">pending</p>
                </div>
              ) : order.is_reoccuring === 1 ? (
                <p className="font-semibold text-sm text-green-600">
                  Reoccurring order completed
                </p>
              ) : (
                <p className="font-semibold text-sm text-green-600">
                  Order validated
                </p>
              )}
            </div>
          </FBCard>
        </section>

        <section className="grid lg:grid-cols-2 gap-10 font-medium">
          <aside className="text-xs rounded-lg border">
            <div className="rounded-t-lg bg-[#F9FAFB] p-3 grid grid-cols-4 gap-4 border-b">
              <p className="col-span-2">User's Info</p>
              <p>Order Date</p>
            </div>

            <div
              className={`rounded-b-lg bg-[#fff] p-3 grid ${
                order.is_reoccuring == 1 ? "grid-cols-4" : "grid-cols-2"
              }  gap-4 items-center`}
            >
              <div
                className={`flex items-center gap-2 ${
                  order.is_reoccuring == 1 && "col-span-2"
                }`}
              >
                <Avatar
                  radius="xl"
                  src={order?.user?.avatar}
                  styles={{
                    placeholder: {
                      color: "#F56630",
                      backgroundColor: "#FFECE5",
                    },
                  }}
                >
                  {order.user.first_name.slice(0, 1)}
                </Avatar>

                <div className="flex flex-col gap-1 overflow-hidden">
                  <p className="text-sm font-semibold text-[#101928] truncate">
                    {order.user.first_name + " " + order.user.last_name}
                  </p>
                  <p className="text-[#667185] truncate">{order.user.email}</p>
                </div>
              </div>

              <div className="text-[#344054]">
                {new Date(order.created_at).toLocaleString("en-US", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: true,
                })}
              </div>

              {order.is_reoccuring == 1 && (
                <p className="bg-[#0F973D] p-1 text-white w-fit rounded-full">
                  {order.times_completed} of {order.total_no_of_times} times
                </p>
              )}
            </div>
          </aside>

          <aside className="text-xs rounded-lg border">
            <div className="rounded-t-lg bg-[#F56630] p-3 grid grid-cols-2 items-center border-b text-white">
              <p>Delivery Info</p>
              <p>Contact Info</p>
              <p></p>
            </div>

            <div className="rounded-b-lg bg-[#fff] p-3 grid grid-cols-2 items-center h-[4rem]">
              <div className="text-[#344054] flex items-center gap-2">
                <LocationIcon />
                <p>
                  {order.type === "delivery"
                    ? order.delivery_address
                    : "Pick up order"}
                </p>
              </div>

              <div className="text-[#344054] flex items-center gap-2">
                <CallIcon />
                <p>
                  {formatPhoneNumber(order?.user?.phone || "08153537619", "NG")}
                </p>
              </div>
            </div>
          </aside>
        </section>

        {(order.is_reoccuring === 1 || order.donation_id) && (
          <section>
            <h2 className="font-semibold">Order List</h2>
            <ReoccurringOrdersList />
          </section>
        )}
      </div>
    </>
  );
};

export default OrderDetails;
