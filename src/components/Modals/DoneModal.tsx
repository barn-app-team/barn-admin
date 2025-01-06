import React from "react";
import { Modal } from "@mantine/core";
import FBButton from "../Utilities/FBButton";

type DoneModalProps = {
  opened: boolean;
  close: () => void;
  title: string;
  img: string;
  textOne?: string;
  textTwo?: string;
  onClick?: () => void;
};

const DoneModal: React.FC<DoneModalProps> = ({
  opened,
  close,
  title,
  img,
  textOne,
  textTwo,
  onClick,
}) => {
  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <div className="space-y-4 flex flex-col items-center justify-center">
        <img src={img} alt="empty-state" className="w-[120px]" />
        <h2 className="font-bold text-[#1A1A21] text-xl">{title}</h2>

        {(textOne || textTwo) && (
          <p className="text-[#8C94A6]">
            <span className="text-[#F56630]">{textOne}</span> {textTwo}{" "}
          </p>
        )}

        {onClick && (
          <FBButton
            className="w-[170px] rounded-lg"
            size="sm"
            onClick={onClick}
          >
            Download Invoice
          </FBButton>
        )}
      </div>
    </Modal>
  );
};

export default DoneModal;
