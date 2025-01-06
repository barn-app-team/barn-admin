import { useDisclosure } from "@mantine/hooks";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import img from "../assets/exported.png";
import { DownloadIcon, FilterIcon } from "../components/CustomIcons";
import EmptyState from "../components/EmptyState";
import Loading from "../components/Loading";
import Done from "../components/Modals/DoneModal";
import ExportModal from "../components/Modals/ExportModal";
import FilterModal from "../components/Modals/FilterModal";
import AllOrders from "../components/OrderManagement/AllOrders";
import FBButton from "../components/Utilities/FBButton";
import { useGetUserOrdersQuery } from "../services/userApi";

const UserOrders = () => {
  const { pathname } = useLocation();
  const user_id = pathname.split("/")[2];

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [openedFilter, { open: openFilter, close: closeFilter }] =
    useDisclosure(false);

  const [openedExport, { open: openExport, close: closeExport }] =
    useDisclosure(false);

  const [
    openedOrderExported,
    { open: openOrderExported, close: closeOrderExported },
  ] = useDisclosure(false);

  const [orders, setOrders] = useState<Order[]>([]);
  const [page, setPage] = useState(1);

  const { data, isFetching, isLoading } = useGetUserOrdersQuery({
    id: user_id,
    page,
  });

  useEffect(() => {
    if (!data) return;

    const orders_data = data.data;
    setOrders(orders_data.orders.data);

    const nextPageNo = orders_data?.orders?.next_page_url?.split("?page=")[1];
    const prevPageNo = orders_data?.orders?.prev_page_url?.split("?page=")[1];

    setPaginationData({
      currentPageNumber: orders_data.orders.current_page,
      nextPageNumber: nextPageNo ? +nextPageNo : null,
      prevPageNumber: prevPageNo ? +prevPageNo : null,
    });
  }, [data]);

  const nextHandler = () => {
    if (orders.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <>
      <FilterModal
        opened={openedFilter}
        close={closeFilter}
        data={["Name", "Order", "Amount", "Order Type", "Date", "Status"]}
      />
      <ExportModal
        opened={openedExport}
        close={closeExport}
        openOrderExported={openOrderExported}
        title="Export orders as csv"
      />
      <Done
        opened={openedOrderExported}
        close={closeOrderExported}
        img={img}
        title="Orders Exported"
        textOne="14/03/34 - 24/04/23"
        textTwo="exported successfully"
      />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl text-[#101928] font-bold">Orders</h3>
          <div className="flex items-center justify-end gap-4">
            <FBButton
              onClick={openFilter}
              leftIcon={<FilterIcon />}
              variant="outline"
              className="!text-[#F56630] !border-[#F56630] rounded-md hover:bg-transparent hover:opacity-80"
            >
              Filter
            </FBButton>

            <FBButton onClick={openExport} leftIcon={<DownloadIcon />}>
              Export CSV
            </FBButton>
          </div>
        </div>

        {orders.length ? (
          <>
            <AllOrders
              orders={orders}
              nextHandler={nextHandler}
              prevHandler={prevHandler}
              paginationData={paginationData}
              personal
            />
          </>
        ) : (
          <EmptyState title="No orders yet" />
        )}
      </div>
    </>
  );
};

export default UserOrders;
