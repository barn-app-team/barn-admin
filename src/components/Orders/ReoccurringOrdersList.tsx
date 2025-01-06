import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Loading from "../Loading";
import Orders from "../Orders";
import { useGetReoccurringOrdersListQuery } from "../../services/orderApi";

const ReoccurringOrdersList = () => {
  const { pathname } = useLocation();
  const reoccurring_id = pathname.split("/")[2];

  const [orders, setOrders] = useState<Order[]>([]);
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching } = useGetReoccurringOrdersListQuery({
    page,
    id: reoccurring_id,
  });

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const nextHandler = () => {
    if (orders.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  useEffect(() => {
    if (!data) return;

    setOrders(data.data.orders.data);

    const nextPageNo = data.data.orders.next_page_url?.split("?page=")[1];
    const prevPageNo = data.data.orders.prev_page_url?.split("?page=")[1];

    setPaginationData({
      currentPageNumber: data.data.orders.current_page,
      nextPageNumber: nextPageNo ? +nextPageNo : null,
      prevPageNumber: prevPageNo ? +prevPageNo : null,
    });
  }, [data]);

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <Orders
      orders={orders}
      nextHandler={nextHandler}
      prevHandler={prevHandler}
      paginationData={paginationData}
    />
  );
};

export default ReoccurringOrdersList;
