import { Avatar, Tabs } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { RootState } from "../app/store";
import AllDonations from "../components/AllDonations";
import FBCard from "../components/Core/FBCard";
import Loading from "../components/Loading";
import FoodMenu from "../components/MenuManagement/FoodMenu";
import DisableUserModal from "../components/Modals/DisableUser";
import EditUserModal from "../components/Modals/EditUserModal";
import AllOrders from "../components/OrderManagement/AllOrders";
import FBButton from "../components/Utilities/FBButton";
import { useGetUserQuery } from "../services/userApi";
import formatPhoneNumber from "../util/formatPhoneNumber";

const UserDetails = () => {
  const userPermissions = useSelector(
    (state: RootState) => state.auth.user?.permissions
  );
  const { pathname } = useLocation();
  const user_id = pathname.split("/")[3];

  const [user, setUser] = useState<User | null>(null);
  const [business, setBusiness] = useState<any | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [donations, setDonations] = useState<any[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

  const { data, refetch } = useGetUserQuery(user_id);

  const [activeTab, setActiveTab] = useState<string | null>("first");

  const vendorTabItems = [
    { value: "first", label: "Orders" },
    { value: "second", label: "Menus" },
  ];

  const donorTabItems = [
    { value: "first", label: "Orders" },
    { value: "second", label: "Donations" },
  ];

  useEffect(() => {
    if (data) {
      setUser(data.data.user);

      if (data.data.orders) {
        setOrders(data.data.orders.data);
      }

      if (data.data.products) {
        setProducts(data.data.products.data);
      }

      if (data.data.donations) {
        setDonations(data.data.donations.data);
      }

      if (data.data.business_details) {
        setBusiness(data.data.business_details);
      }
    }
  }, [data]);

  const [
    openedDisableUser,
    { open: openDisableUser, close: closeDisableUser },
  ] = useDisclosure(false);

  const [openedUpdateUser, { open: openUpdateUser, close: closeUpdateUser }] =
    useDisclosure(false);

  const navigate = useNavigate();

  if (!user) return <Loading />;

  return (
    <>
      <DisableUserModal
        opened={openedDisableUser}
        close={closeDisableUser}
        userId={user_id}
        refetch={refetch}
        isDisabled={user.status === "disabled" ? 1 : 0}
      />
      <EditUserModal
        opened={openedUpdateUser}
        close={closeUpdateUser}
        data={{ email: user.email, phone: user?.phone || "08100000000" }}
        refetch={refetch}
        user_id={user_id}
      />

      <div>
        <FBCard className="!w-full">
          <button
            onClick={() => {
              navigate(-1);
            }}
            className="flex items-center hover:underline text-gray-500"
          >
            <IconChevronLeft />
            Go back
          </button>

          <div className="mt-6">
            <p
              className={`${
                user?.user_type === "vendor"
                  ? "bg-[#FFECE5] text-[#AD3307]"
                  : user?.user_type === "recipient"
                  ? "bg-[#E7F6EC] text-[#036B26]"
                  : "bg-[#E3EFFC] text-[#04326B]"
              } font-semibold p-3 rounded-full h-[30px] w-fit flex items-center capitalize`}
            >
              {user?.user_type}
            </p>

            <div className="flex flex-col justify-center items-center">
              <Avatar
                radius="xl"
                size="100px"
                src={user?.avatar || user?.business_details?.logo}
                styles={{
                  placeholder: {
                    color: "#F56630",
                    backgroundColor: "#FFECE5",
                  },
                }}
              >
                {user?.first_name?.slice(0, 1)} {user?.last_name.slice(0, 1)}
              </Avatar>

              <p className="font-semibold mt-2">
                {user?.first_name + " " + user?.last_name}
              </p>
            </div>

            <div className="flex items-baseline justify-between gap-8 mt-8">
              <aside>
                <p className="font-semibold">Email:</p>
                <p className="text-[#667185] text-sm">{user?.email}</p>
              </aside>

              <aside>
                <p className="font-semibold">Joined Date:</p>
                <p className="text-[#667185] text-sm">
                  {new Date(user ? user?.created_at : "").toLocaleString(
                    "en-US",
                    {
                      
                      month: "short",
                      day: "2-digit",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: true,
                    }
                  )}
                </p>
              </aside>

              <aside>
                <p className="font-semibold">Phone Number:</p>
                <p className="text-[#667185] text-sm">
                  {formatPhoneNumber(user?.phone, "NG")}
                </p>
              </aside>

              {user?.user_type === "vendor" && (
                <aside>
                  <p className="font-semibold">Business Name:</p>
                  <p className="text-[#667185] text-sm">
                    {business?.business_name}
                  </p>
                </aside>
              )}
            </div>

            <div className="mt-8 flex items-center gap-8">
              {userPermissions?.includes("disable-user") && (
                <FBButton
                  variant="outline"
                  className="text-[#98A2B3] border-[#98A2B3] hover:text-[#98A2B3] !w-[-webkit-fill-available]"
                  size="lg"
                  onClick={openDisableUser}
                >
                  {user.status === "disabled" ? "Enable" : "Disable"} User
                </FBButton>
              )}

              {userPermissions?.includes("edit-user") && (
                <FBButton
                  className="!w-[-webkit-fill-available]"
                  size="lg"
                  onClick={openUpdateUser}
                >
                  Edit User
                </FBButton>
              )}
            </div>
          </div>

          <div className="space-y-4 mt-8">
            <h3 className="text-[var(--grey-color-900)] font-semibold text-lg">
              {user.user_type === "recipient"
                ? "Previous Orders"
                : user.user_type === "donor"
                ? ""
                : ""}
            </h3>

            {user.user_type === "vendor" && (
              <Tabs
                defaultValue="first"
                value={activeTab}
                onTabChange={setActiveTab}
                className="mt-8"
              >
                <Tabs.List className="w-fit border rounded-lg bg-white overflow-hidden mb-6">
                  {vendorTabItems.map((tabItem, index) => (
                    <Tabs.Tab
                      key={tabItem.value}
                      value={tabItem.value}
                      className={`${
                        activeTab === tabItem.value
                          ? "!text-[#1D2739] !bg-[#E4E7EC] font-semibold"
                          : "text-[#98A2B3]"
                      } font-medium rounded-none py-3 ${
                        index !== vendorTabItems.length - 1
                          ? "border-r-[#E4E7EC]"
                          : ""
                      }`}
                      style={{
                        borderRight:
                          index !== vendorTabItems.length - 1
                            ? "solid 2px #E4E7EC"
                            : "none",
                      }}
                    >
                      {tabItem.label}
                    </Tabs.Tab>
                  ))}
                </Tabs.List>

                <Tabs.Panel value="first">
                  <AllOrders
                    orders={orders}
                    pagination={false}
                    personal={true}
                    user_type={user.user_type}
                  />
                </Tabs.Panel>

                <Tabs.Panel value="second">
                  <FoodMenu
                    menus={products}
                    personal={true}
                    pagination={false}
                  />
                </Tabs.Panel>
              </Tabs>
            )}

            {user.user_type === "donor" && (
              <Tabs
                defaultValue="first"
                value={activeTab}
                onTabChange={setActiveTab}
                className="mt-8"
              >
                <Tabs.List className="w-fit border rounded-lg bg-white overflow-hidden mb-6">
                  {donorTabItems.map((tabItem, index) => (
                    <Tabs.Tab
                      key={tabItem.value}
                      value={tabItem.value}
                      className={`${
                        activeTab === tabItem.value
                          ? "!text-[#1D2739] !bg-[#E4E7EC] font-semibold"
                          : "text-[#98A2B3]"
                      } font-medium rounded-none py-3 ${
                        index !== donorTabItems.length - 1
                          ? "border-r-[#E4E7EC]"
                          : ""
                      }`}
                      style={{
                        borderRight:
                          index !== donorTabItems.length - 1
                            ? "solid 2px #E4E7EC"
                            : "none",
                      }}
                    >
                      {tabItem.label}
                    </Tabs.Tab>
                  ))}
                </Tabs.List>

                <Tabs.Panel value="first">
                  <AllOrders
                    orders={orders}
                    pagination={false}
                    personal
                    user_type={user.user_type}
                  />
                </Tabs.Panel>

                <Tabs.Panel value="second">
                  <AllDonations
                    donations={donations}
                    pagination={false}
                    personal
                  />
                </Tabs.Panel>
              </Tabs>
            )}

            {user.user_type === "recipient" && (
              <AllOrders orders={orders} personal pagination={false} />
            )}
          </div>

          <Link
            to={
              activeTab === "first"
                ? `/users/${user.id}/orders`
                : activeTab === "second" && user.user_type === "donor"
                ? `/users/${user.id}/donations`
                : `/users/${user.id}/menu`
            }
            className="flex items-center gap-1 text-[#EB5017] text-sm hover:underline underline-offset-2"
          >
            See All
            <IconChevronRight />
          </Link>
        </FBCard>
      </div>
    </>
  );
};

export default UserDetails;
