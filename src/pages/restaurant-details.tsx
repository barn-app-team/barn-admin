import { Avatar, Input, Tabs } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconChevronLeft, IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AccountBalance from "../components/AccountDetails";
import Branches from "../components/Branches";
import FBCard from "../components/Core/FBCard";
import { BlockFilterIcon } from "../components/CustomIcons";
import Employees from "../components/Employees";
import Loading from "../components/Loading";
import FoodMenu from "../components/MenuManagement/FoodMenu";
import FBButton from "../components/Utilities/FBButton";
import Transactions from "../components/Wallet/Transactions";
import { useGetBusinessQuery } from "../services/businessApi";
import formatCurrency from "../util/formatCurrency";
import FreezeBusinessModal from "../components/Modals/FreezeBusinessModal";
import Promotions from "../components/Promotions";
import { RootState } from "../app/store";
import { useSelector } from "react-redux";

const RestaurantDetails = () => {
  const userPermissions = useSelector(
    (state: RootState) => state.auth.user?.permissions
  );
  const { pathname } = useLocation();
  const business_id = pathname.split("/")[2];

  const [business, setBusiness] = useState<Business | null>(null);
  const [totalBalance, setTotalBalance] = useState(0);

  const [totalSales, setTotalSales] = useState(0);

  const { data, refetch } = useGetBusinessQuery(business_id);

  useEffect(() => {
    if (data) {
      setBusiness(data.data.business);

      const branches = data.data.business.branches;

      const totalSales = branches.reduce((acc: any, branch: any) => {
        return acc + parseFloat(branch.total_sales);
      }, 0);

      const totalBalance = branches.reduce((acc: any, branch: any) => {
        return acc + parseFloat(branch.branch.wallet.balance);
      }, 0);

      setTotalBalance(totalBalance);
      setTotalSales(totalSales);
    }
  }, [data]);

  const [
    openedFreezeBusiness,
    { open: openFreezeBusiness, close: closeFreezeBusiness },
  ] = useDisclosure(false);

  const [activeTab, setActiveTab] = useState<string | null>("first");

  const tabItems = [
    { value: "first", label: "Menu's" },
    { value: "second", label: "Transactions" },
    { value: "third", label: "Employees" },
    { value: "fourth", label: "Branches" },
    { value: "fifth", label: "Promotions" },
  ];

  if (!business) return <Loading />;

  return (
    <>
      <FreezeBusinessModal
        opened={openedFreezeBusiness}
        close={closeFreezeBusiness}
        businessId={business_id}
        refetch={refetch}
        isDeactivated={business.business.is_deactivated}
      />

      <div>
        <FBCard className="!w-full">
          <Link
            to="/restaurants"
            className="flex items-center hover:underline text-gray-500"
          >
            <IconChevronLeft />
            Go back
          </Link>
          <div>
            <div>
              <div className="flex justify-center gap-4">
                <Avatar
                  radius="md"
                  size="120px"
                  src={business.business.logo}
                  styles={{
                    placeholder: {
                      color: "#F56630",
                      backgroundColor: "#FFECE5",
                    },
                    image: {
                      objectFit: "contain",
                    },
                  }}
                  className="border"
                >
                  {business?.user?.first_name.slice(0, 2)}
                </Avatar>
                <AccountBalance balance={totalBalance || 0} />
              </div>

              <p className="font-semibold text-center mt-4">
                {business.business.business_name}
              </p>
            </div>

            <div className="flex items-baseline justify-between gap-8 mt-8">
              <aside>
                <p className="font-semibold">Vendor:</p>

                <div className="flex items-center gap-4">
                  <Avatar
                    radius="xl"
                    src={business?.user?.profile_photo}
                    styles={{
                      placeholder: {
                        color: "#F56630",
                        backgroundColor: "#FFECE5",
                      },
                    }}
                  >
                    {business?.user?.first_name.slice(0, 1)}
                  </Avatar>

                  <p>
                    {business?.user?.first_name +
                      " " +
                      business?.user?.last_name}
                  </p>
                </div>
              </aside>

              <aside>
                <p className="font-semibold">Total Sales:</p>
                <p className="text-[#667185] text-sm">
                  {formatCurrency(totalSales)}
                </p>
              </aside>

              <aside>
                <p className="font-semibold">No. of menus:</p>
                <p className="text-[#667185] text-sm">
                  {business.products.length}
                </p>
              </aside>

              <aside className="max-w-[250px]">
                <p className="font-semibold">Location:</p>
                <p className="text-[#667185] text-sm">
                  {business.business.address}
                </p>
              </aside>
            </div>

            <div className="mt-8 flex items-center gap-8">
              {userPermissions?.includes("disable-restaurant") && (
                <FBButton
                  variant="outline"
                  className={`!w-[-webkit-fill-available] ${
                    business.business.is_deactivated === 0
                      ? "!text-[#D42620] !border-[#D42620]"
                      : "!text-[#98A2B3] bg-[#98A2B3] border-[#98A2B3]"
                  }`}
                  size="lg"
                  onClick={openFreezeBusiness}
                >
                  {business.business.is_deactivated === 0
                    ? "Deactivate"
                    : "Activate"}{" "}
                  Restaurant
                </FBButton>
              )}
            </div>
          </div>

          <div className="space-y-4 mt-8">
            <Tabs
              defaultValue="first"
              value={activeTab}
              onTabChange={setActiveTab}
              className="mt-8"
            >
              <div className="flex items-center justify-between">
                <Tabs.List className="w-fit border rounded-lg bg-white overflow-hidden">
                  {tabItems.map((tabItem, index) => (
                    <Tabs.Tab
                      key={tabItem.value}
                      value={tabItem.value}
                      className={`${
                        activeTab === tabItem.value
                          ? "!text-[#1D2739] !bg-[#E4E7EC] font-semibold"
                          : "text-[#98A2B3]"
                      } font-medium rounded-none py-3 ${
                        index !== tabItems.length - 1
                          ? "border-r-[#E4E7EC]"
                          : ""
                      }`}
                      style={{
                        borderRight:
                          index !== tabItems.length - 1
                            ? "solid 2px #E4E7EC"
                            : "none",
                      }}
                    >
                      {tabItem.label}
                    </Tabs.Tab>
                  ))}
                </Tabs.List>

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
                    // onClick={openAddCategory}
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

              <Tabs.Panel value="first">
                <FoodMenu
                  menus={business.products}
                  personal={true}
                  pagination={false}
                />
              </Tabs.Panel>

              <Tabs.Panel value="second">
                <Transactions
                  transactions={business.transactions}
                  pagination={false}
                  business_id={business_id}
                />
              </Tabs.Panel>

              <Tabs.Panel value="third">
                <Employees employees={business.employees} pagination={false} />
              </Tabs.Panel>

              <Tabs.Panel value="fourth">
                <Branches branches={business.branches} pagination={false} />
              </Tabs.Panel>

              <Tabs.Panel value="fifth">
                <Promotions
                  promotions={business.promotions}
                  pagination={false}
                />
              </Tabs.Panel>
            </Tabs>
          </div>
        </FBCard>
      </div>
    </>
  );
};

export default RestaurantDetails;
