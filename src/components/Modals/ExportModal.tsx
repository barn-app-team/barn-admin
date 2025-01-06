import { Divider, Modal } from "@mantine/core";
import React from "react";

import FBButton from "../Utilities/FBButton";
import FBDateInput from "../Utilities/FBDateInput";
import { DateIcon, EndDateIcon } from "../CustomIcons";

type ExportModalProps = {
  opened: boolean;
  close: () => void;
  openOrderExported: () => void;
  title: string;
};

const ExportModal: React.FC<ExportModalProps> = ({
  opened,
  close,
  openOrderExported,
  title,
}) => {
  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="font-semibold text-xl text-center">{title}</h2>
      <p className="text-center text-[#8C94A6]">Export as csv</p>

      <div className="space-y-6 mt-6">
        <FBDateInput
          label="From"
          placeholder="Start export date"
          rightSection={<DateIcon />}
        />
        <FBDateInput
          label="To"
          placeholder="End export date"
          rightSection={<EndDateIcon />}
        />
      </div>

      <Divider className="my-6" />
      <div className="w-full flex items-center gap-8 pb-2">
        <FBButton
          variant="outline"
          size="lg"
          className="!w-[-webkit-fill-available] rounded-lg"
          onClick={close}
        >
          Back
        </FBButton>
        <FBButton
          size="lg"
          className="!w-[-webkit-fill-available] rounded-lg"
          onClick={() => {
            close();
            openOrderExported();
          }}
        >
          Export
        </FBButton>
      </div>
    </Modal>
  );
};

export default ExportModal;
