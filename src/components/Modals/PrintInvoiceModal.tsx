import { Modal } from "@mantine/core";
import React from "react";

import img from "../../assets/empty-state.png";
import FBButton from "../Utilities/FBButton";

type PrintInvoiceModalProps = {
  opened: boolean;
  close: () => void;
};

const PrintInvoiceModal: React.FC<PrintInvoiceModalProps> = ({
  opened,
  close,
}) => {
  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <div className="space-y-4 flex flex-col items-center justify-center">
        <img src={img} alt="empty-state" className="w-[150px]" />
        <h2 className="font-bold text-[#1A1A21] text-xl">Invoice generated</h2>
        <FBButton className="w-[170px] rounded-lg" size="sm">
          Download Invoice
        </FBButton>
      </div>
    </Modal>
  );
};
export default PrintInvoiceModal;
