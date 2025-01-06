import { Checkbox, Divider, Modal } from "@mantine/core";
import React from "react";

import FBButton from "../Utilities/FBButton";

type FilterModalProps = {
  opened: boolean;
  close: () => void;
  data: string[];
};

const FilterModal: React.FC<FilterModalProps> = ({ opened, close, data }) => {
  return (
    <Modal opened={opened} onClose={close} centered size="550px">
      <h2 className="font-semibold text-xl text-center">Filter</h2>
      <p className="text-center text-[#8C94A6]">Filter your layout</p>

      <div className="space-y-12 mt-6 px-8">
        {data.map((data, index) => (
          <Checkbox label={data} key={index} />
        ))}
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
        <FBButton size="lg" className="!w-[-webkit-fill-available] rounded-lg">
          Update
        </FBButton>
      </div>
    </Modal>
  );
};
export default FilterModal;
