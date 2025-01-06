import { Tooltip } from "@mantine/core";
import { IconEye, IconEyeOff, IconInfoCircle } from "@tabler/icons-react";
import React, { useState } from "react";
import formatCurrency from "../util/formatCurrency";

type AccountBalanceProps = {
  balance: number;
};

const AccountBalance: React.FC<AccountBalanceProps> = ({ balance }) => {
  const [balanceVisible, setBalanceVisible] = useState(true);

  const toggleBalanceVisibility = () => {
    setBalanceVisible((prevVisible) => !prevVisible);
  };

  return (
    <>
      <aside className="bg-[#000000] p-4 text-white rounded-lg space-y-4 min-w-[250px]">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-xs text-[var(--grey-color-400)]">
              Available Balance
            </p>
            <h2 className="text-2xl font-bold pt-2">
              {balanceVisible ? <>{formatCurrency(balance)}</> : "****"}
            </h2>

            <div className="flex items-center gap-1">
              <p className="text-xs">
                <span className="text-[var(--grey-color-400)]">
                  Payout Balance:
                </span>{" "}
                {balanceVisible ? formatCurrency(balance) : "****"}
              </p>

              <Tooltip
                label="Your payout balance"
                color="#F56630"
                styles={{
                  tooltip: { fontSize: 10 },
                }}
              >
                <IconInfoCircle size={10} color="#F56630" />
              </Tooltip>
            </div>
          </div>

          <button onClick={toggleBalanceVisibility}>
            {balanceVisible ? (
              <IconEyeOff color="var(--grey-color-500)" size={25} />
            ) : (
              <IconEye color="var(--grey-color-500)" size={25} />
            )}
          </button>
        </div>
      </aside>
    </>
  );
};
export default AccountBalance;
