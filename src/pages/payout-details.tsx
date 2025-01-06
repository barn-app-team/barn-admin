import { IconChevronRight } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import FBCard from "../components/Core/FBCard";
import Loading from "../components/Loading";
import FBButton from "../components/Utilities/FBButton";
import {
  useApprovePayoutMutation,
  useGetPayoutQuery,
} from "../services/transactionApi";
import formatCurrency from "../util/formatCurrency";
import { notifications } from "@mantine/notifications";
import { RootState } from "../app/store";
import { useSelector } from "react-redux";

const PayoutDetails = () => {
  const userPermissions = useSelector(
    (state: RootState) => state.auth.user?.permissions
  );
  const { pathname } = useLocation();
  const payout_id = pathname.split("/")[2];

  const [transaction, setTransaction] = useState<any | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetPayoutQuery(payout_id);

  const [approvePayout, { isLoading: loadingApprove }] =
    useApprovePayoutMutation();

  useEffect(() => {
    if (data) {
      setTransaction(data.data.payout);
    }
  }, [data]);

  const approve = async () => {
    try {
      const res = await approvePayout(payout_id).unwrap();

      notifications.show({
        color: "green",
        message: res?.data?.message || "Payout approved successfully",
      });

      refetch();
    } catch (error: any) {
      notifications.show({
        color: "red",
        message: error?.data?.error || "Error deleting user",
      });
    }
  };

  if (isLoading || isFetching || !transaction) {
    return <Loading />;
  }

  console.log(transaction, "transaction...");

  return (
    <>
      <div className="space-y-8">
        <section className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
          <p className="flex items-center">
            <Link to="/payouts" className="hover:underline">
              Payout
            </Link>{" "}
            <IconChevronRight stroke={1.5} size={20} />{" "}
            <span className="text-sm text-gray-500">
              Foodbank PAYOUT-{transaction.id}
            </span>
          </p>

          {userPermissions?.includes("approve-payout") &&
            transaction.status === "pending" && (
              <FBButton
                onClick={approve}
                loading={loadingApprove}
                className="w-fit"
              >
                Approve
              </FBButton>
            )}
        </section>

        <section>
          <FBCard className="!w-full">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-[var(--primary-color)]">
                  Settled Amount
                </h3>
                <p className="text-xl mt-1 font-semibold">
                  {formatCurrency(transaction.amount)}
                </p>
              </div>

              <p
                className={`${
                  transaction.status === "approved"
                    ? "bg-[#E7F6EC] text-[#036B26]"
                    : transaction.status === "failed"
                    ? "bg-[#FBEAE9] text-[#9E0A05]"
                    : "bg-yellow-200 text-yellow-700"
                } h-fit w-fit text-center p-1 rounded-xl px-3 font-medium lowercase`}
              >
                {transaction.status}
              </p>
            </div>

            <div className="border-t px-8 my-8" />

            <div className="text-sm space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Total Amount:</p>
                <p className="capitalize font-medium lg:text-end">
                  {formatCurrency(+transaction.total_amount)}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Charges:</p>
                <p className="capitalize font-medium lg:text-end">
                  {formatCurrency(+transaction.charge)}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Account number:</p>
                <p className="font-medium lg:text-end">
                  {transaction.account_number}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Account name:</p>
                <p className="font-medium lg:text-end">
                  {transaction.account_name}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Bank name:</p>
                <p className="font-medium lg:text-end">
                  {transaction.bank_name}
                </p>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <p className="text-gray-600">Initiated at:</p>
                <p className="font-medium lg:text-end">
                  {new Date(transaction.created_at).toLocaleString("en-US", {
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
                <p className="text-gray-600">Provider:</p>
                <p className="capitalize font-medium lg:text-end">
                  {transaction.provider}
                </p>
              </div>
            </div>
          </FBCard>
        </section>
      </div>
    </>
  );
};

export default PayoutDetails;
