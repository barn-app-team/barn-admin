import { useEffect, useState } from "react";
import { useGetAllOrdersQuery } from "../services/orderApi";

const useOrders = (
  page = 1,
  status?: string | null,
  date?: Date | null,
  is_reoccuring?: string | null
) => {
  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersStats, setOrdersStats] = useState({
    total_orders_overall: 0,
    total_orders_weekly: 0,
    total_orders_today: 0,
    total_reoccurring_orders: 0,
  });

  // const currentDate = new Date().toISOString().split("T")[0];
  const { data, isLoading, isFetching } = useGetAllOrdersQuery({
    page,
    date: date ? date?.toISOString().split("T")[0] : undefined,
    status: status ? status : undefined,
    is_reoccuring: is_reoccuring ? is_reoccuring : undefined,
  });

  useEffect(() => {
    if (data) {
      const orders_data = data.data;
      setOrders(orders_data.orders.data);

      setOrdersStats({
        total_orders_overall: orders_data.total_orders_overall,
        total_orders_today: orders_data.total_orders_today,
        total_reoccurring_orders: orders_data.total_reoccurring_orders,
        total_orders_weekly: orders_data.total_orders_week,
      });

      const nextPageNo = orders_data?.orders?.next_page_url?.split("?page=")[1];
      const prevPageNo = orders_data?.orders?.prev_page_url?.split("?page=")[1];

      setPaginationData({
        currentPageNumber: orders_data.orders.current_page,
        nextPageNumber: nextPageNo ? +nextPageNo : null,
        prevPageNumber: prevPageNo ? +prevPageNo : null,
      });
    }
  }, [data, orders]);

  return {
    orders,
    isLoading,
    isFetching,
    paginationData,
    ordersStats,
  };
};

export default useOrders;
