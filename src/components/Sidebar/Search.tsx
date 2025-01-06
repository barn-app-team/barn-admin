import { Input } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import React from "react";

type SearchProps = {
  className?: string;
};

const Search: React.FC<SearchProps> = ({ className }) => {
  return (
    <div className="">
      <Input
        icon={<IconSearch stroke={2} color="#98A2B3" size={20} />}
        placeholder="Search"
        styles={{
          input: {
            border: "solid 1px #D0D5DD",
            backgroundColor: "#fff",
            color: "#98A2B3",
            "::placeholder": {
              color: "#98A2B3",
            },
          },
        }}
        className={`${className}`}
      />
    </div>
  );
};
export default Search;
