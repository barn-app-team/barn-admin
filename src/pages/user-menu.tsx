import { Input } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { BlockFilterIcon } from "../components/CustomIcons";
import Loading from "../components/Loading";
import FoodMenu from "../components/MenuManagement/FoodMenu";
import FilterModal from "../components/Modals/FilterModal";
import FBButton from "../components/Utilities/FBButton";
import { useGetUserProductsQuery } from "../services/userApi";
import EmptyState from "../components/EmptyState";

const UserMenu = () => {
  const { pathname } = useLocation();
  const user_id = pathname.split("/")[2];

  const [openedFilter, { open: openAddCategory, close: closeFilter }] =
    useDisclosure(false);

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [menu, setMenu] = useState<Product[]>([]);
  const [page, setPage] = useState(1);

  const { data, isFetching, isLoading } = useGetUserProductsQuery({
    id: user_id,
    page,
  });

  useEffect(() => {
    if (!data) return;

    const menu_data = data.data;
    setMenu(menu_data.products.data);

    const nextPageNo = menu_data?.products?.next_page_url?.split("?page=")[1];
    const prevPageNo = menu_data?.products?.prev_page_url?.split("?page=")[1];

    setPaginationData({
      currentPageNumber: menu_data.products.current_page,
      nextPageNumber: nextPageNo ? +nextPageNo : null,
      prevPageNumber: prevPageNo ? +prevPageNo : null,
    });
  }, [data]);

  const nextHandler = () => {
    if (menu.length < 10) return;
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
        data={["Vendor", "Category", "Amount", "Location", "Date", "Status"]}
      />

      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Menu</h3>
        <div className="flex items-center gap-4">
          <Input
            icon={<IconSearch stroke={2} color="#98A2B3" size={20} />}
            styles={{
              input: {
                border: "solid 1px #D0D5DD",
                backgroundColor: "#fff",
                borderRadius: "5px",
                color: "#98A2B3",
                "::placeholder": {
                  color: "#98A2B3",
                },
              },
            }}
            style={{
              boxShadow: "0px 3px 2px -2px rgba(0, 0, 0, 0.06)",
              width: "250px",
            }}
            placeholder="Search here..."
          />
          <FBButton
            onClick={openAddCategory}
            leftIcon={<BlockFilterIcon />}
            className="!text-[#344054] !border-[#D0D5DD] rounded-xl bg-white hover:opacity-80 hover:bg-white"
            style={{
              boxShadow: "0px 3px 2px -2px rgba(0, 0, 0, 0.06)",
            }}
          >
            Filter
          </FBButton>
        </div>
      </div>

      {menu.length ? (
        <>
          <FoodMenu
            menus={menu}
            nextHandler={nextHandler}
            prevHandler={prevHandler}
            paginationData={paginationData}
            personal
          />
        </>
      ) : (
        <EmptyState title="No menu yet" />
      )}
    </>
  );
};

export default UserMenu;
