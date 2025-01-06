import { IconDotsVertical, IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import TableLayout from "../components/TableLayout";
import { useGetBusinessesQuery } from "../services/businessApi";
import { Input } from "@mantine/core";
import { Helmet } from "react-helmet-async";

const Restaurants = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");

  const [paginationData, setPaginationData] = useState<Pagination>({
    currentPageNumber: 0,
    prevPageNumber: 0,
    nextPageNumber: 0,
  });

  const [businesses, setBusinesses] = useState<any[]>([]);

  const { data, isLoading, isFetching } = useGetBusinessesQuery(page);

  useEffect(() => {
    if (data) {
      const businesses_data = data.data;

      setBusinesses(businesses_data.businesses);

      const nextPageNo =
        businesses_data?.pagination?.next_page_url?.split("?page=")[1];
      const prevPageNo =
        businesses_data?.pagination?.prev_page_url?.split("?page=")[1];

      setPaginationData({
        currentPageNumber: businesses_data.pagination.current_page,
        nextPageNumber: nextPageNo ? +nextPageNo : null,
        prevPageNumber: prevPageNo ? +prevPageNo : null,
      });
    }
  }, [data]);

  const nextHandler = () => {
    if (businesses.length < 10) return;
    setPage((prev) => prev + 1);
  };

  const prevHandler = () => {
    if (page === 1) return;
    setPage((prev) => prev - 1);
  };

  const filteredBusinesses = businesses.filter((business) => {
    const businessName = business?.business?.business_name.toLowerCase() || "";
    const vendorName =
      (
        business?.user?.first_name +
        " " +
        business?.user?.last_name
      ).toLowerCase() || "";
    const location = business?.business?.address.toLowerCase() || "";

    return (
      businessName.includes(searchTerm.toLowerCase()) ||
      vendorName.includes(searchTerm.toLowerCase()) ||
      location.includes(searchTerm.toLowerCase())
    );
  });

  const th = (
    <tr>
      <th className="table-head">Name</th>
      <th className="table-head">Vendor</th>
      <th className="table-head">Location</th>
      <th className="table-head block">Joined Date</th>
      <th></th>
    </tr>
  );

  const rows = filteredBusinesses.map((business, index) => (
    <tr key={index}>
      <td className="text-[#344054]">{business?.business?.business_name}</td>
      <td className="text-[#344054]">
        {business?.user?.first_name + " " + business?.user?.last_name}
      </td>
      <td className="text-[#344054]">
        {business?.business?.address.length > 30
          ? business?.business?.address.slice(0, 30) + "..."
          : business?.business?.address}
      </td>
      <td className="text-[#344054]">
        {new Date(
          business?.business?.created_at || business?.business?.updated_at
        ).toLocaleString("en-US", {
          
          month: "short",
          day: "2-digit",
          year: "numeric",
        })}
      </td>
      <td>
        <button
          className="block p-1 rounded-lg border"
          onClick={() => navigate(`/restaurants/${business?.business.id}`)}
        >
          <IconDotsVertical stroke={1.5} />
        </button>
      </td>
    </tr>
  ));

  if (isLoading || isFetching) {
    return <Loading />;
  }

  return (
    <>
      <Helmet>
        <title>Restaurants | Admin - Foodbank</title>
      </Helmet>

      <div className="flex items-center justify-between">
        <h3 className="text-xl text-[#101928] font-bold">Restaurants</h3>
        <div className="flex items-center gap-4">
          <Input
            icon={<IconSearch stroke={2} color="#98A2B3" size={20} />}
            styles={{
              input: {
                border: "solid 1px #D0D5DD",
                backgroundColor: "#fff",
                borderRadius: "5px",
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
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <TableLayout
        th={th}
        rows={rows}
        nextHandler={nextHandler}
        prevHandler={prevHandler}
        paginationData={paginationData}
      />
    </>
  );
};

export default Restaurants;
