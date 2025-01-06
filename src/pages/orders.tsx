import { useState } from "react";
import EmptyState from "../components/EmptyState";
import Loading from "../components/Loading";
import AllOrders from "../components/OrderManagement/AllOrders";
import Header from "../components/OrderManagement/Header";
import FBSelect from "../components/Utilities/FBSelect";
import FBDateInput from "../components/Utilities/FBDateInput";
import useOrders from "../hooks/useOrders";
import FBInput from "../components/Utilities/FBInput";
import { format } from "date-fns";

const Orders = () => {
  const [page, setPage] = useState(1);
  const [isReoccurring, setIsReoccurring] = useState<string | null>(null);
  const [orderStatus, setOrderStatus] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const { orders, isLoading, isFetching, ordersStats, paginationData } =
    useOrders(page, undefined, date, undefined);

  const filterOrders = (orders: Order[]) => {
    return orders.filter((order) => {
      const lowerCaseQuery = searchTerm.toLowerCase();

      const orderMatches =
        order.order_code.toLowerCase().includes(lowerCaseQuery) ||
        order.status.toLowerCase().includes(lowerCaseQuery) ||
        (order.delivery_address &&
          order.delivery_address.toLowerCase().includes(lowerCaseQuery));

      const productMatches = order.order_products.some((orderProduct: any) =>
        orderProduct.products.name.toLowerCase().includes(lowerCaseQuery)
      );

      const typeMatches =
        (lowerCaseQuery === "single" && order.is_reoccuring === 0) ||
        (lowerCaseQuery === "reoccurring" && order.is_reoccuring === 1);

      const userMatches =
        order.user &&
        (order.user.first_name.toLowerCase().includes(lowerCaseQuery) ||
          order.user.last_name.toLowerCase().includes(lowerCaseQuery) ||
          order.user.email.toLowerCase().includes(lowerCaseQuery));

      const vendorMatches = order.vendor_business.business_details.business_name
        .toLowerCase()
        .includes(lowerCaseQuery);

      return (
        orderMatches ||
        productMatches ||
        userMatches ||
        typeMatches ||
        vendorMatches
      );
    });
  };

  const sortOrders = (orders: Order[]) => {
    let sortedOrders = [...orders];

    if (orderStatus) {
      sortedOrders = sortedOrders.filter(
        (order) => order.status === orderStatus
      );
    }

    if (isReoccurring !== null) {
      sortedOrders = sortedOrders.filter(
        (order) => order.is_reoccuring.toString() === isReoccurring
      );
    }

    if (date) {
      // Format selected date to YYYY-MM-DD using date-fns
      const selectedDate = format(date, "yyyy-MM-dd");

      // console.log(selectedDate, "selectedDate...");

      // Filter orders based on the selected date
      sortedOrders = sortedOrders.filter((order) => {
        // Use date-fns to format the order created_at to YYYY-MM-DD
        const orderDate = format(new Date(order.created_at), "yyyy-MM-dd");

        // console.log(orderDate, "orderDate...");
        // Compare selected date with order date
        return orderDate === selectedDate;
      });
    }

    return sortedOrders;
  };

  const nextHandler = () => {
    if (sortedOrders.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  if (isLoading || isFetching) {
    return <Loading />;
  }

  const filteredOrders = filterOrders(orders);
  const sortedOrders = sortOrders(filteredOrders);

  return (
    <>
      <div className="space-y-4">
        <Header ordersStats={ordersStats} />

        <div>
          <div className="flex flex-col gap-4 justify-between mt-8">
            <div className="flex items-center gap-4">
              <FBSelect
                value={orderStatus}
                onChange={setOrderStatus}
                placeholder="Sort by Order Status"
                data={[
                  { value: "delivered", label: "Delivered" },
                  { value: "pending", label: "Pending" },
                ]}
                allowDeselect
              />

              <FBSelect
                value={isReoccurring}
                onChange={setIsReoccurring}
                placeholder="Sort by Order Type"
                data={[
                  { value: "0", label: "Single" },
                  { value: "1", label: "Reoccurring" },
                ]}
                allowDeselect
              />

              <FBDateInput
                placeholder="Sort by Date"
                maxDate={new Date()}
                value={date}
                onChange={setDate}
                allowDeselect
              />
            </div>

            <div className="w-fu">
              <FBInput
                type="text"
                placeholder="Search Orders"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {sortedOrders.length ? (
          <>
            <AllOrders
              orders={sortedOrders}
              nextHandler={nextHandler}
              prevHandler={prevHandler}
              paginationData={paginationData}
            />
          </>
        ) : (
          <EmptyState title="No orders found" />
        )}
      </div>
    </>
  );
};

export default Orders;
