import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import { IconChevronRight } from "@tabler/icons-react";
import FBCard from "../components/Core/FBCard";
import formatCurrency from "../util/formatCurrency";
import { Avatar } from "@mantine/core";
import { useGetTransactionQuery } from "../services/businessApi";

const TransactionDetails = () => {
  const { pathname } = useLocation();

  const business_id = pathname.split("/")[2];
  const transaction_id = pathname.split("/")[4];

  const [transaction, setTransaction] = useState<any | null>(null);

  const { data, isLoading, isFetching } = useGetTransactionQuery({
    id: business_id,
    transaction_id,
  });

  useEffect(() => {
    if (data) {
      setTransaction(data.data.transaction);
    }
  }, [data]);

  if (isLoading || isFetching || !transaction) {
    return <Loading />;
  }

  return (
    <>
      <div className="space-y-8">
        <section>
          <p className="flex items-center">
            <Link
              to={`/restaurants/${business_id}`}
              className="hover:underline"
            >
              Transactions
            </Link>{" "}
            <IconChevronRight stroke={1.5} size={20} />{" "}
            <span className="text-sm text-gray-500">
              Foodbank INV-{transaction.id}
            </span>
          </p>
        </section>

        <section>
          <FBCard className="!w-full">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-[var(--primary-color)]">
                  Settled Amount
                </h3>
                <p className="text-xl mt-1 font-semibold">
                  {formatCurrency(transaction?.amount)}
                </p>
              </div>

              <p
                className={`${
                  transaction.status === "successful"
                    ? "bg-[#E7F6EC] text-[#036B26]"
                    : transaction.status === "failed"
                    ? "bg-[#FBEAE9] text-[#9E0A05]"
                    : "bg-yellow-200 text-yellow-700"
                } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium lowercase`}
              >
                {transaction?.status}
              </p>
            </div>

            <div className="border-t px-8 my-8" />

            <div className="text-sm space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Total Amount:</p>
                <p className="font-medium lg:text-end">
                  {formatCurrency(transaction?.total_amount)}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Charges:</p>
                <p className="font-medium lg:text-end">
                  {formatCurrency(transaction?.total_charge)}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Type:</p>
                <p className="font-medium capitalize lg:text-end">
                  {transaction?.type}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Provider:</p>
                <p className="font-medium capitalize lg:text-end">
                  {transaction?.provider}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Paid for:</p>
                <p className="font-medium capitalize lg:text-end">
                  {transaction?.tx_for.replace("-", " ") ?? "-"}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Paid At:</p>
                <p className="font-medium lg:text-end">
                  {new Date(transaction?.created_at).toLocaleString("en-US", {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Description:</p>
                <p className="font-medium capitalize lg:text-end">
                  {transaction?.description ?? "-"}
                </p>
              </div>
            </div>
          </FBCard>
        </section>

        <div className="grid grid-cols-2">
          <section className="text-xs rounded-lg border">
            <div className="rounded-t-lg bg-[#F9FAFB] p-3 border-b">
              <p className="col-span-2">Initiated by</p>
              <p></p>
            </div>

            <div className={`rounded-b-lg bg-[#fff] p-3 items-center`}>
              <div className={`flex items-center gap-2`}>
                <Avatar
                  radius="xl"
                  src={transaction.from.avatar}
                  styles={{
                    placeholder: {
                      color: "#F56630",
                      backgroundColor: "#FFECE5",
                    },
                  }}
                >
                  {transaction.from.first_name.slice(0, 1)}
                </Avatar>

                <div className="flex flex-col gap-1 overflow-hidden">
                  <p className="text-sm font-semibold text-[#101928] truncate">
                    {transaction.from.first_name +
                      " " +
                      transaction.from.last_name}
                  </p>
                  <p className="text-[#667185] truncate">
                    {transaction.from.email}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default TransactionDetails;
