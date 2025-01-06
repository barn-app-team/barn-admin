import { useEffect, useState } from "react";
import { useGetUsersQuery } from "../services/userApi";

const useUsers = (page = 1, type = "recipient") => {
  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [users, setUsers] = useState<User[]>([]);
  const { data, isLoading, isFetching } = useGetUsersQuery({
    page,
    type,
  });

  useEffect(() => {
    if (data) {
      const users_data = data.data;
      setUsers(users_data.users.data);

      const nextPageNo = users_data?.users?.next_page_url?.split("?page=")[1];
      const prevPageNo = users_data?.users?.prev_page_url?.split("?page=")[1];

      setPaginationData({
        currentPageNumber: users_data.users.current_page,
        nextPageNumber: nextPageNo ? +nextPageNo : null,
        prevPageNumber: prevPageNo ? +prevPageNo : null,
      });
    }
  }, [data]);

  return {
    users,
    isLoading,
    isFetching,
    paginationData,
  };
};

export default useUsers;
